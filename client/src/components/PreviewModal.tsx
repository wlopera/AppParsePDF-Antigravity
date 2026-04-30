import { motion, AnimatePresence } from 'framer-motion';
import { X, Maximize2 } from 'lucide-react';

interface PreviewModalProps {
  url: string;
  isOpen: boolean;
  onClose: () => void;
  title?: string;
}

export function PreviewModal({ url, isOpen, onClose, title = "Vista Previa" }: PreviewModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="modal-overlay">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0"
            style={{ position: 'absolute', inset: 0 }}
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
            className="modal-container"
          >
            {/* Header */}
            <div className="modal-header">
              <div className="modal-title-group">
                <div className="modal-icon">
                  <Maximize2 size={20} />
                </div>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: '#1f2937' }}>{title}</h3>
              </div>
              <button
                onClick={onClose}
                className="modal-close-btn"
              >
                <X size={24} />
              </button>
            </div>

            {/* PDF Content */}
            <div className="modal-body">
              <iframe
                key={url}
                src={url ? `${url}#view=FitH` : ''}
                title="PDF Preview Modal"
              />
            </div>
            
            {/* Footer */}
            <div className="modal-footer">
              <button
                onClick={onClose}
                className="btn-close-modal"
              >
                Cerrar
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
