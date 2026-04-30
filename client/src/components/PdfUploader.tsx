import { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, FileCheck } from 'lucide-react'

interface PdfUploaderProps {
  onFileSelect: (file: File) => void;
  currentFileName?: string;
}

export function PdfUploader({ onFileSelect, currentFileName }: PdfUploaderProps) {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      onFileSelect(acceptedFiles[0]);
    }
  }, [onFileSelect]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'] },
    multiple: false
  });

  return (
    <div 
      {...getRootProps()} 
      className={`dropzone ${isDragActive ? 'dropzone-active' : ''}`}
    >
      <input {...getInputProps()} />
      <div className="flex flex-col items-center gap-4">
        <div className={`p-4 rounded-full ${currentFileName ? 'bg-emerald-500/10 text-emerald-500' : 'bg-slate-50 text-slate-400'}`}>
          {currentFileName ? <FileCheck size={40} /> : <Upload size={40} />}
        </div>
        <div>
          <p className="text-lg font-medium text-slate-700">
            {currentFileName ? currentFileName : 'Busca tu archivo PDF'}
          </p>
          <p className="text-sm text-slate-500 mt-1">
            Arrastra y suelta aquí o haz clic para seleccionar
          </p>
        </div>
      </div>
    </div>
  );
}
