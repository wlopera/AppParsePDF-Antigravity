import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import { spawn } from 'child_process';
import fs from 'fs';

const router = Router();
const ROOT_DIR = path.join(__dirname, '../..');
const INPUT_DIR = path.join(ROOT_DIR, 'inputPDF');
const OUTPUT_DIR = path.join(ROOT_DIR, 'outputPDF');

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
          console.warn(`[Servidor] No se pudo eliminar ${file}: el archivo está en uso.`);
        } else {
          console.error(`[Servidor] Error al eliminar ${file}:`, err);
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

router.post('/dividir-pdf', upload.single('pdf'), (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, error: 'No se subió ningún archivo' });

  const inputPath = req.file.path;
  const scriptPath = path.join(ROOT_DIR, 'server/split_pdf.py');
  
  const pythonProcess = spawn('python', [scriptPath, inputPath, OUTPUT_DIR]);

  let pythonError = '';
  pythonProcess.stderr.on('data', (data) => pythonError += data.toString());

  pythonProcess.on('close', (code) => {
    if (code === 0) {
      const files = fs.readdirSync(OUTPUT_DIR)
        .filter(f => f.endsWith('.pdf') && f.startsWith(path.parse(req.file!.originalname).name));
      
      res.json({
        success: true,
        files: files.map(f => ({
          name: f,
          url: `/download/${f}`
        }))
      });
    } else {
      res.status(500).json({ success: false, error: pythonError });
    }
  });
});

export default router;
