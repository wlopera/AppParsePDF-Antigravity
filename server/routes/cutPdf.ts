import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import { spawn } from 'child_process';
import fs from 'fs';

const router = Router();
const ROOT_DIR = path.join(__dirname, '../..');
const INPUT_DIR = path.join(ROOT_DIR, 'inputCutoutPDF');
const OUTPUT_DIR = path.join(ROOT_DIR, 'outputCutoutPDF');

if (!fs.existsSync(INPUT_DIR)) fs.mkdirSync(INPUT_DIR, { recursive: true });
if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });

const cleanDirectory = (directory: string) => {
  if (fs.existsSync(directory)) {
    const files = fs.readdirSync(directory);
    for (const file of files) {
      const filePath = path.join(directory, file);
      try {
        if (fs.lstatSync(filePath).isFile()) {
          fs.unlinkSync(filePath);
        }
      } catch (err: any) {
        if (err.code === 'EBUSY') {
          console.warn(`[Server] No se pudo eliminar ${file}: el archivo está en uso.`);
        } else {
          console.error(`[Server] Error al eliminar ${file}:`, err);
        }
      }
    }
  }
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cleanDirectory(INPUT_DIR);
    cleanDirectory(OUTPUT_DIR);
    cb(null, INPUT_DIR);
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname);
  }
});

const upload = multer({ storage });

router.post('/recortar-pdf', upload.single('pdf'), (req, res) => {
  console.log('[Server] Petición de recorte recibida');
  if (!req.file) {
    return res.status(400).json({ success: false, error: 'No file' });
  }

  // Parsear coordenadas desde el cuerpo de la petición
  const { headerCoords, tableCoords } = req.body;
  let coordsArgs: string[] = [];
  
  if (headerCoords && tableCoords) {
    try {
      const h = JSON.parse(headerCoords);
      const t = JSON.parse(tableCoords);
      coordsArgs = [
        h.x0.toString(), h.y0.toString(), h.x1.toString(), h.y1.toString(),
        t.x0.toString(), t.y0.toString(), t.x1.toString(), t.y1.toString()
      ];
    } catch (e) {
      console.error('Error parseando coordenadas:', e);
    }
  }

  const inputPath = path.resolve(req.file.path);
  const scriptPath = path.resolve(path.join(ROOT_DIR, 'server/cut_pdf.py'));
  const outputPath = path.resolve(OUTPUT_DIR);
  
  console.log(`[Server] Ejecutando Python: ${scriptPath}`);
  console.log(`[Server] Coordenadas: ${coordsArgs.join(', ')}`);
  
  const pythonProcess = spawn('python', [scriptPath, inputPath, outputPath, ...coordsArgs]);

  let pythonError = '';

  pythonProcess.stdout.on('data', (data) => console.log(`[Python] ${data}`));
  pythonProcess.stderr.on('data', (data) => {
    pythonError += data.toString();
    console.error(`[Python Error] ${data}`);
  });

  pythonProcess.on('close', (code) => {
    console.log(`[Server] Proceso Python cerrado con código ${code}`);
    if (code === 0) {
      const files = fs.readdirSync(OUTPUT_DIR).filter(f => f.endsWith('.pdf'));
      res.json({
        success: true,
        files: files.map(f => ({
          name: f,
          url: `/download-cut/${f}`
        }))
      });
    } else {
      res.status(500).json({ success: false, error: pythonError || 'Error en script de recorte' });
    }
  });
});

export default router;
