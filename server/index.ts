import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';

import splitPdfRouter from './routes/splitPdf';
import cutPdfRouter from './routes/cutPdf';

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

const ROOT_DIR = path.join(__dirname, '..');
const OUTPUT_DIR = path.join(ROOT_DIR, 'outputPDF');
const OUTPUT_CUT_DIR = path.join(ROOT_DIR, 'outputCutoutPDF');

if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });
if (!fs.existsSync(OUTPUT_CUT_DIR)) fs.mkdirSync(OUTPUT_CUT_DIR, { recursive: true });

// Rutas modulares
app.use('/api', splitPdfRouter);
app.use('/api', cutPdfRouter);

// Servir archivos procesados
app.use('/download', express.static(OUTPUT_DIR));
app.use('/download-cut', express.static(OUTPUT_CUT_DIR));

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
