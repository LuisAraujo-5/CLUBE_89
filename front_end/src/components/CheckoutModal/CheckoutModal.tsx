import React, { useState } from 'react';
import './CheckoutModal.css';
import { X, ShieldCheck, QrCode, CreditCard, CheckCircle2 } from 'lucide-react';

interface CheckoutModalProps {
  course: {
    id: string;
    title: string;
    price: number;
  } | null;
  userId: string;
  onClose: () => void;
  onSuccess: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  course,
  userId,
  onClose,
  onSuccess,
}) => {
  const [method, setMethod] = useState<'PIX' | 'CREDIT_CARD'>('PIX');
  const [loading, setLoading] = useState(false);
  const [checkoutResult, setCheckoutResult] = useState<any>(null);

  if (!course) return null;

  const handleProcessCheckout = async () => {
    setLoading(true);
    try {
      // 1. Gera checkout via Stone no backend
      const res = await fetch('http://localhost:3333/api/checkout/pay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          courseId: course.id,
          paymentMethod: method,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setCheckoutResult(data);

      // Simula confirmação imediata via Webhook oficial Stone (para testes de dev)
      setTimeout(async () => {
        await fetch('http://localhost:3333/api/webhooks/stone', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            stoneTransactionId: data.stoneTransactionId,
            event: 'transaction.paid',
            status: 'PAID',
          }),
        });
      }, 1500);
    } catch (err: any) {
      alert(err.message || 'Erro ao processar pagamento Stone');
    } finally {
      setLoading(false);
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
          <ShieldCheck size={14} /> AdquirenteStone Checkout
        </div>

        <h2 style={{ fontSize: '1.3rem', fontWeight: 800 }}>{course.title}</h2>
        <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#38BDF8' }}>
          R$ {course.price.toFixed(2).replace('.', ',')}
        </div>

        {!checkoutResult ? (
          <>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
              <button
                style={{
                  flex: 1,
                  padding: '0.75rem',
                  borderRadius: '10px',
                  border: method === 'PIX' ? '2px solid #6366F1' : '1px solid rgba(255,255,255,0.1)',
                  background: method === 'PIX' ? 'rgba(99,102,241,0.15)' : 'rgba(255,255,255,0.03)',
                  color: 'white',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                }}
                onClick={() => setMethod('PIX')}
              >
                <QrCode size={18} /> PIX (Instantâneo)
              </button>

              <button
                style={{
                  flex: 1,
                  padding: '0.75rem',
                  borderRadius: '10px',
                  border: method === 'CREDIT_CARD' ? '2px solid #6366F1' : '1px solid rgba(255,255,255,0.1)',
                  background: method === 'CREDIT_CARD' ? 'rgba(99,102,241,0.15)' : 'rgba(255,255,255,0.03)',
                  color: 'white',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                }}
                onClick={() => setMethod('CREDIT_CARD')}
              >
                <CreditCard size={18} /> Cartão de Crédito
              </button>
            </div>

            <button
              className="c89-pay-btn"
              onClick={handleProcessCheckout}
              disabled={loading}
            >
              {loading ? 'Processando na Stone...' : `Pagar R$ ${course.price.toFixed(2)}`}
            </button>
          </>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#10B981', fontWeight: 700 }}>
              <CheckCircle2 size={20} /> Transação Aprovada pela Stone!
            </div>
            <p style={{ fontSize: '0.875rem', color: '#94A3B8' }}>
              O pagamento foi processado com sucesso. O curso foi liberado em <strong>Meus Cursos</strong>.
            </p>
            {checkoutResult.pixCode && (
              <div className="c89-pix-code-box">
                {checkoutResult.pixCode}
              </div>
            )}
            <button className="c89-pay-btn" onClick={onSuccess}>
              Começar a Assistir Agora
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
