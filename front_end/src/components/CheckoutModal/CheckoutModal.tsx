import React, { useState } from 'react';
import './CheckoutModal.css';
import { X, ShieldCheck, QrCode, Copy, Clock } from 'lucide-react';
import { api } from '../../services/api';

interface CheckoutModalProps {
  course: {
    id: string;
    title: string;
    price: number;
  } | null;
  onClose: () => void;
  onSuccess: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  course,
  onClose,
  onSuccess,
}) => {
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [checkoutResult, setCheckoutResult] = useState<any>(null);

  if (!course) return null;

  const handleProcessCheckout = async () => {
    setLoading(true);
    try {
      // Gera o PIX no backend. O curso só é liberado quando o pagamento é confirmado.
      const data = await api.processCheckout(course.id, 'PIX');
      setCheckoutResult(data);
    } catch (err: any) {
      alert(err.message || 'Erro ao gerar o PIX');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(checkoutResult.pixCode);
      setCopied(true);
    } catch {
      alert('Não foi possível copiar. Selecione o código e copie manualmente.');
    }
  };

  return (
    <div className="c89-modal-overlay">
      <div className="c89-modal-card">
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            background: 'none',
            border: 'none',
            color: '#94A3B8',
            cursor: 'pointer',
          }}
        >
          <X size={20} />
        </button>

        <div className="c89-stone-badge">
          <ShieldCheck size={14} /> Pagamento via PIX
        </div>

        <h2 style={{ fontSize: '1.3rem', fontWeight: 800 }}>{course.title}</h2>
        <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#81D8D0' }}>
          R$ {course.price.toFixed(2).replace('.', ',')}
        </div>

        {!checkoutResult ? (
          <>
            <div
              style={{
                padding: '0.75rem',
                borderRadius: '10px',
                border: '2px solid #81D8D0',
                background: 'rgba(129, 216, 208,0.15)',
                color: 'white',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                marginTop: '0.5rem',
              }}
            >
              <QrCode size={18} /> PIX (Copia e Cola)
            </div>

            <button
              className="c89-pay-btn"
              onClick={handleProcessCheckout}
              disabled={loading}
            >
              {loading ? 'Gerando PIX...' : `Gerar PIX de R$ ${course.price.toFixed(2).replace('.', ',')}`}
            </button>
          </>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#C9D3D6', fontWeight: 700 }}>
              <Clock size={20} /> Aguardando pagamento
            </div>
            <p style={{ fontSize: '0.875rem', color: '#94A3B8' }}>
              Copie o código abaixo e pague no app do seu banco (PIX Copia e Cola). Assim que o pagamento for
              confirmado, o curso aparece em <strong>Meus Cursos</strong>. Referência: <strong>{checkoutResult.stoneTransactionId}</strong>
            </p>
            <div className="c89-pix-code-box">
              {checkoutResult.pixCode}
            </div>
            <button className="c89-pay-btn" onClick={handleCopy}>
              <Copy size={16} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
              {copied ? 'Código copiado!' : 'Copiar código PIX'}
            </button>
            <button
              onClick={onSuccess}
              style={{ background: 'none', border: 'none', color: '#94A3B8', fontSize: '0.85rem', cursor: 'pointer' }}
            >
              Já paguei, ir para Meus Cursos
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
