import { Download, File as FileIcon, ExternalLink } from 'lucide-react'

interface ProcessedFile {
  name: string;
  url: string;
}

interface ResultsPanelProps {
  files: ProcessedFile[];
}

export function ResultsPanel({ files }: ResultsPanelProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {files.map((file, index) => (
        <div 
          key={index}
          className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-xl hover:bg-slate-100 transition-colors group"
        >
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="p-2 bg-blue-500/10 text-blue-500 rounded-lg">
              <FileIcon size={20} />
            </div>
            <span className="text-sm font-medium truncate text-slate-700">
              {file.name}
            </span>
          </div>
          
          <div className="flex gap-2">
            <a 
              href={file.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 text-slate-400 hover:text-slate-600 transition-colors"
              title="Abrir en pestaña nueva"
            >
              <ExternalLink size={18} />
            </a>
            <a 
              href={file.url} 
              download={file.name}
              className="p-2 bg-emerald-500/10 text-emerald-600 rounded-lg hover:bg-emerald-500 hover:text-white transition-all"
              title="Descargar"
            >
              <Download size={18} />
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
