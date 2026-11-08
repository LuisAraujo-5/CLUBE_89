import React, { useState } from 'react';
import './CheckoutModal.css';
import { X, ShieldCheck, QrCode, Copy, Clock, CreditCard, MessageCircle } from 'lucide-react';
import { api } from '../../services/api';
import { company } from '../../legal/companyInfo';

type PaymentMethod = 'PIX' | 'CREDIT_CARD';

const whatsappNumber = '55' + company.whatsapp.replace(/\D/g, '');
const formatPrice = (value: number) => value.toFixed(2).replace('.', ',');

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
  const [method, setMethod] = useState<PaymentMethod>('PIX');

  if (!course) return null;

  const handleProcessCheckout = async () => {
    setLoading(true);
    try {
      // Registra a compra no backend. O curso só é liberado quando o pagamento é confirmado.
      const data = await api.processCheckout(course.id, method);
      setCheckoutResult(data);
    } catch (err: any) {
      alert(err.message || 'Erro ao registrar a compra');
    } finally {
      setLoading(false);
    }
  };

  const cardWhatsappLink = (reference: string) =>
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      `Olá! Quero pagar no cartão de crédito o curso "${course.title}" (R$ ${formatPrice(course.price)}). ` +
        `Código da compra: ${reference}. Pode me enviar o link de pagamento da Stone?`,
    )}`;

  const methodButtonStyle = (selected: boolean): React.CSSProperties => ({
    flex: 1,
    padding: '0.75rem',
    borderRadius: '10px',
    border: selected ? '2px solid #81D8D0' : '2px solid rgba(255, 255, 255, 0.12)',
    background: selected ? 'rgba(129, 216, 208, 0.15)' : 'transparent',
    color: selected ? 'white' : '#C9D3D6',
    fontWeight: 700,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    cursor: 'pointer',
    fontSize: '0.9rem',
  });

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
          <ShieldCheck size={14} /> {method === 'PIX' ? 'Pagamento via PIX' : 'Cartão de crédito via Stone'}
        </div>

        <h2 style={{ fontSize: '1.3rem', fontWeight: 800 }}>{course.title}</h2>
        <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#81D8D0' }}>
          R$ {formatPrice(course.price)}
        </div>

        {!checkoutResult ? (
          <>
            <div role="radiogroup" aria-label="Forma de pagamento" style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
              <button type="button" role="radio" aria-checked={method === 'PIX'} style={methodButtonStyle(method === 'PIX')} onClick={() => setMethod('PIX')}>
                <QrCode size={18} /> PIX
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={method === 'CREDIT_CARD'}
                style={methodButtonStyle(method === 'CREDIT_CARD')}
                onClick={() => setMethod('CREDIT_CARD')}
              >
                <CreditCard size={18} /> Cartão de crédito
              </button>
            </div>

            {method === 'CREDIT_CARD' && (
              <p style={{ fontSize: '0.875rem', color: '#94A3B8', margin: 0 }}>
                Você recebe pelo WhatsApp um link de pagamento seguro da Stone e paga com seu cartão, podendo parcelar
                conforme as opções do link. O valor é o mesmo do PIX.
              </p>
            )}

            <button
              className="c89-pay-btn"
              onClick={handleProcessCheckout}
              disabled={loading}
            >
              {loading
                ? 'Registrando...'
                : method === 'PIX'
                  ? `Gerar PIX de R$ ${formatPrice(course.price)}`
                  : `Comprar no cartão por R$ ${formatPrice(course.price)}`}
            </button>
          </>
        ) : checkoutResult.paymentMethod === 'CREDIT_CARD' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#C9D3D6', fontWeight: 700 }}>
              <Clock size={20} /> Aguardando pagamento
            </div>
            <p style={{ fontSize: '0.875rem', color: '#94A3B8' }}>
              Sua compra foi registrada. Toque no botão abaixo para pedir o link de pagamento no WhatsApp da academia; a
              mensagem já vai com o curso e o código da compra. Depois que o pagamento for confirmado, o curso aparece em{' '}
              <strong>Meus Cursos</strong>. Código da compra: <strong>{checkoutResult.stoneTransactionId}</strong>
            </p>
            <a
              className="c89-pay-btn"
              href={cardWhatsappLink(checkoutResult.stoneTransactionId)}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'none' }}
            >
              <MessageCircle size={18} /> Pedir link no WhatsApp
            </a>
            <button
              onClick={onSuccess}
              style={{ background: 'none', border: 'none', color: '#94A3B8', fontSize: '0.85rem', cursor: 'pointer' }}
            >
              Já paguei, ir para Meus Cursos
            </button>
          </div>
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
