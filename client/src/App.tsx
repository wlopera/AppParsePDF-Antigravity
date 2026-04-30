import { useState } from 'react'
import { Sidebar } from './components/Sidebar'
import { SeparatorModule } from './components/SeparatorModule'
import { CutoutModule } from './components/CutoutModule'
import { Printer, Share2, ChevronRight } from 'lucide-react'

function App() {
  const [activeModule, setActiveModule] = useState<'split' | 'cut'>('split');

  return (
    <div className="app-container">
      <Sidebar activeModule={activeModule} setActiveModule={setActiveModule} />

      <main className="main-content">
        <header className="top-bar">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-slate-400">Inicio</span>
            <ChevronRight size={14} className="text-slate-400" />
            <span className="text-slate-400">PDF Procesador</span>
            <ChevronRight size={14} className="text-slate-400" />
            <span className="font-bold text-slate-800">
              {activeModule === 'split' ? 'Separar' : 'Recortar'}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 ml-4">
              <button className="sidebar-item" style={{ width: 'auto', padding: '8px' }}>
                <Printer size={18} />
              </button>
              <button className="sidebar-item" style={{ width: 'auto', padding: '8px' }}>
                <Share2 size={18} />
              </button>
            </div>
          </div>
        </header>

        <div className="content-wrapper">
          <header className="flex justify-between items-end mb-10">
            <div>
              <h1 style={{ fontSize: '42px', fontWeight: 800, color: '#111827', letterSpacing: '-0.04em', marginBottom: '8px' }}>
                {activeModule === 'split' ? 'Separar Documento' : 'Recortar PDF'}
              </h1>
              <p style={{ fontSize: '16px', color: '#6b7280', fontWeight: 500 }}>
                {activeModule === 'split'
                  ? 'Divide archivos PDF en páginas individuales con un click.'
                  : 'Extrae automáticamente las secciones de encabezado y tabla.'}
              </p>
            </div>
          </header>

          <div className="module-container">
            {activeModule === 'split' ? <SeparatorModule /> : <CutoutModule />}
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
