import { useState, cloneElement } from 'react'
import { PdfUploader } from './PdfUploader'
import { ResultsPanel } from './ResultsPanel'
import { Scissors, FileText, AlertCircle, CheckCircle2, Maximize2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { PdfModal } from './PdfModal'

interface ProcessedFile {
  name: string;
  url: string;
}

export function CutoutModule() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const [results, setResults] = useState<ProcessedFile[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Coordenadas iniciales por defecto
  const [headerCoords, setHeaderCoords] = useState({ x0: 660, y0: 0, x1: 792, y1: 612 });
  const [tableCoords, setTableCoords] = useState({ x0: 0, y0: 0, x1: 680, y1: 612 });

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);
    setResults([]);
    setError(null);
    const url = URL.createObjectURL(selectedFile);
    setPreviewUrl(url);
  };

  const handleProcess = async () => {
    if (!file) return;
    setProcessing(true);
    setError(null);

    const formData = new FormData();
    formData.append('pdf', file);
    formData.append('headerCoords', JSON.stringify(headerCoords));
    formData.append('tableCoords', JSON.stringify(tableCoords));

    try {
      const response = await fetch('/api/recortar-pdf', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      if (data.success) {
        setResults(data.files);
      } else {
        setError(data.error || 'Error al procesar el archivo');
      }
    } catch (err) {
      setError('Error de conexión con el servidor');
    } finally {
      setProcessing(false);
    }
  };

  const renderCoordInputs = (title: string, coords: any, setCoords: any, icon: React.ReactNode) => (
    <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-lg transition-all hover:border-indigo-200">
      <div className="flex items-center gap-2 mb-6">
        <div className="text-slate-700">
          {cloneElement(icon as React.ReactElement, { size: 24 })}
        </div>
        <h3 className="text-xl font-bold text-slate-800 tracking-tight">{title}</h3>
      </div>
      
      <div className="space-y-3">
        {['x0', 'y0', 'x1', 'y1'].map((key) => (
          <div key={key} className="flex items-center gap-3">
            <div className="w-8">
              <label className="text-sm font-bold text-slate-500 uppercase">
                {key}
              </label>
            </div>
            <div className="flex-1">
              <input
                type="number"
                value={coords[key as keyof typeof coords]}
                onChange={(e) => setCoords({ ...coords, [key]: parseFloat(e.target.value) || 0 })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-base font-bold text-slate-800 focus:bg-white focus:border-indigo-500 outline-none transition-all"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <>
      <PdfModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        pdfUrl={previewUrl || ''}
        title={file?.name || 'Vista Previa'}
      />

      <div className="fade-in py-5">
        <section className="glass-card p-10">
          <div className="mb-6">
            <h2 className="text-3xl font-bold flex items-center gap-3 text-slate-900 tracking-tight">
              <Scissors className="text-slate-800" size={28} />
              Recortar PDF
            </h2>
            <p className="text-sm text-slate-400 font-bold ml-10">MODO EXTRACCIÓN DE ETIQUETAS</p>
          </div>

          <div className="mb-4 ml-10">
            <PdfUploader onFileSelect={handleFileSelect} currentFileName={file?.name} />
          </div>

          <AnimatePresence>
            {file && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
              >
                {/* Forzamos el layout horizontal con estilos en línea para asegurar que aparezcan uno al lado del otro */}
                <div 
                  style={{ 
                    display: 'grid', 
                    gridTemplateColumns: '1fr 1fr', 
                    gap: '10px', 
                    margin: '10px 0 10px 40px' 
                  }}
                >
                  {renderCoordInputs(
                    "Área Encabezado",
                    headerCoords,
                    setHeaderCoords,
                    <FileText />
                  )}
                  {renderCoordInputs(
                    "Área Tabla",
                    tableCoords,
                    setTableCoords,
                    <Scissors />
                  )}
                </div>

                <div className="space-y-4 ml-10">
                  {/* Vista de miniatura */}
                  <div style={{
                    padding: '24px',
                    backgroundColor: '#f8fafc',
                    borderRadius: '24px',
                    border: '1px solid #e2e8f0',
                  }}>
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <div className="w-3 h-3 rounded-full bg-indigo-500 animate-pulse"></div>
                        <p className="text-xs font-black text-slate-500 uppercase tracking-widest">
                          Vista Previa Interactiva
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-indigo-600 hover:bg-indigo-50 hover:border-indigo-200 transition-all shadow-sm active:scale-95"
                      >
                        <Maximize2 size={14} />
                        Ver en Pantalla Completa
                      </button>
                    </div>

                    <div className="relative rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-2xl">
                      <iframe
                        src={previewUrl + '#toolbar=0&navpanes=0'}
                        className="w-full h-[450px] border-none block"
                        title="PDF Interactive Preview"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col items-center gap-4">
                    <button
                      onClick={handleProcess}
                      disabled={processing}
                      className="btn-primary text-xl px-16 py-6 w-full md:w-auto shadow-2xl hover:translate-y-[-2px] active:translate-y-[1px] transition-all"
                      style={{ borderRadius: '24px' }}
                    >
                      {processing ? (
                        <div className="spinner" />
                      ) : (
                        <>
                          <Scissors size={24} />
                          Generar Recortes PDF
                        </>
                      )}
                    </button>
                    <p className="text-xs text-slate-400 font-medium">
                      Se generarán dos archivos independientes: <strong>header.pdf</strong> y <strong>tabla.pdf</strong>
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>



        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3 text-red-600 mt-6"
            >
              <AlertCircle />
              {error}
            </motion.div>
          )}

          {results.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card mt-8"
            >
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-slate-800">
                <CheckCircle2 className="text-emerald-500" size={24} />
                Resultado del recorte
              </h2>
              <ResultsPanel files={results} />
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
