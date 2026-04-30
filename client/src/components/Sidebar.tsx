import {
  Files,
  Scissors,
  LayoutDashboard,
  Home,
  ShieldCheck,
  Target,
  Settings,
  Bell,
  MoreHorizontal,
  Box,
  ChevronDown
} from 'lucide-react'

interface SidebarProps {
  activeModule: 'split' | 'cut';
  setActiveModule: (module: 'split' | 'cut') => void;
}

export function Sidebar({ activeModule, setActiveModule }: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-box">
          <Box size={20} />
        </div>
        <h1 style={{ fontSize: '20px', fontWeight: 800, letterSpacing: '-0.02em' }}>CONTROL PDF</h1>
      </div>

      <div className="nav-section">
        <div className="nav-label">Herramientas PDF</div>
        <button
          onClick={() => setActiveModule('split')}
          className={`sidebar-item ${activeModule === 'split' ? 'active' : ''}`}
        >
          <Files size={18} />
          <span>Separar PDF</span>
        </button>

        <button
          onClick={() => setActiveModule('cut')}
          className={`sidebar-item ${activeModule === 'cut' ? 'active' : ''}`}
        >
          <Scissors size={18} />
          <span>Recortar PDF</span>
        </button>
      </div>

      <div style={{ marginTop: 'auto' }}>

        <div style={{
          marginTop: '1rem',
          padding: '1rem',
          background: '#f9fafb',
          borderRadius: '16px',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem'
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #6366f1, #a855f7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 'bold',
            fontSize: '14px'
          }}>WL</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: '13px', fontWeight: 700, color: '#111827', margin: 0 }}>William Lopera</p>
            <p style={{ fontSize: '11px', color: '#6b7280', margin: 0 }}>Administrador</p>
          </div>
          <button style={{ border: 'none', background: 'transparent', color: '#9ca3af', cursor: 'pointer' }}>
            <Bell size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
}
