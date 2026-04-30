import { useState } from 'react'
import { PdfUploader } from './PdfUploader'
import { ResultsPanel } from './ResultsPanel'
import { FileText, Scissors, AlertCircle, CheckCircle2, Maximize2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { PdfModal } from './PdfModal'

interface ProcessedFile {
  name: string;
  url: string;
}

export function SeparatorModule() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const [results, setResults] = useState<ProcessedFile[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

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

    try {
      const response = await fetch('/api/dividir-pdf', {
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

  return (
    <>
      {/* Componente Modal para vista expandida */}
      <PdfModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        pdfUrl={previewUrl || ''}
        title={file?.name || 'Vista Previa'}
      />

      <div className="fade-in py-5">
        <section className="glass-card p-10">
          <div style={{ marginBottom: '24px' }}>
            <h2 className="text-xl font-bold flex items-center gap-2 text-slate-800">
              <FileText className="text-emerald-500" size={24} />
              Separar PDF por páginas
            </h2>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <PdfUploader onFileSelect={handleFileSelect} currentFileName={file?.name} />
          </div>
          
          <AnimatePresence>
            {file && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
              >
                {/* Contenedor de miniatura interactiva */}
                <div style={{ 
                  padding: '20px', 
                  backgroundColor: '#f8fafc', 
                  borderRadius: '20px', 
                  border: '1px solid #e2e8f0',
                  marginBottom: '24px',
                  maxWidth: '700px',
                  margin: '0 auto 24px'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                      <p style={{ fontSize: '11px', color: '#64748b', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        Miniatura Navegable
                      </p>
                    </div>
                    <button 
                      type="button"
                      onClick={() => setIsModalOpen(true)}
                      style={{ 
                        fontSize: '11px', 
                        fontWeight: 700, 
                        color: '#4f46e5', 
                        backgroundColor: 'white',
                        border: '1px solid #e2e8f0',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '4px 12px',
                        borderRadius: '6px',
                        boxShadow: '0 1px 2px 0 rgba(0,0,0,0.05)'
                      }}
                      className="hover:bg-indigo-50 hover:border-indigo-200 transition-all"
                    >
                      <Maximize2 size={12} />
                      Pantalla Completa
                    </button>
                  </div>

                  <div 
                    style={{ 
                      position: 'relative', 
                      borderRadius: '12px', 
                      overflow: 'hidden', 
                      backgroundColor: 'white', 
                      border: '1px solid #e2e8f0',
                      boxShadow: 'inset 0 2px 4px 0 rgba(0,0,0,0.05)'
                    }}
                  >
                    <iframe 
                      src={previewUrl + '#toolbar=0&navpanes=0'} 
                      style={{ 
                        width: '100%', 
                        height: '250px', 
                        border: 'none',
                        display: 'block'
                      }}
                      title="PDF Interactive Preview"
                    />
                  </div>
                  
                  <p style={{ fontSize: '10px', color: '#94a3b8', textAlign: 'center', marginTop: '8px', fontWeight: 500 }}>
                    Puedes hacer scroll dentro de la miniatura para navegar por las páginas
                  </p>
                </div>

                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <button 
                    onClick={handleProcess}
                    disabled={processing}
                    className="btn-primary text-lg px-12 py-4 w-full md:w-auto shadow-xl"
                  >
                    {processing ? (
                      <div className="spinner" />
                    ) : (
                      <>
                        <Scissors size={20} />
                        Separar documento PDF
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Sección de Resultados y Errores */}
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
                Páginas procesadas
              </h2>
              <ResultsPanel files={results} />
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
