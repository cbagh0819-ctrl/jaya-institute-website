import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, ExternalLink, MessageCircle, ShieldCheck, Smartphone, X } from 'lucide-react';
import { buildUpiUrl, INSTITUTE_INFO } from '../data/instituteData';

export function UpiPaymentModal({ paymentTarget, onClose }) {
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [copied, setCopied] = useState(false);

  const upiUrl = paymentTarget
    ? buildUpiUrl({
        courseTitle: paymentTarget.title,
        amount: paymentTarget.amount,
      })
    : '';

  useEffect(() => {
    if (!upiUrl) return;
    let cancelled = false;
    QRCode.toDataURL(upiUrl, {
      width: 240,
      margin: 2,
      color: { dark: '#0f2544', light: '#ffffff' },
    })
      .then((url) => {
        if (!cancelled) setQrDataUrl(url);
      })
      .catch(() => {
        if (!cancelled) setQrDataUrl('');
      });
    return () => {
      cancelled = true;
    };
  }, [upiUrl]);

  useEffect(() => {
    if (!paymentTarget) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [paymentTarget, onClose]);

  if (!paymentTarget) return null;

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(INSTITUTE_INFO.upiId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const whatsappConfirmMsg = `Hello Jaya Institute! I am paying the fee via UPI (${INSTITUTE_INFO.upiId}) for:\nCourse: ${paymentTarget.title}${paymentTarget.feeLabel ? `\nFee: ${paymentTarget.feeLabel}` : ''}\nPlease confirm my admission batch.`;

  return (
    <div
      className="lightbox-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="UPI Fee Payment"
    >
      <div className="upi-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="upi-close"
          aria-label="Close payment modal"
          onClick={onClose}
        >
          <X size={20} />
        </button>

        <div className="upi-header">
          <span className="upi-pill">
            <ShieldCheck size={14} />
            Official UPI Payment
          </span>
          <h3>{paymentTarget.title}</h3>
          <p className="upi-amount-line">
            {paymentTarget.feeLabel ? (
              <>
                Payable Fee: <strong>{paymentTarget.feeLabel}</strong>
              </>
            ) : (
              'Pay Admission / Batch Fee via any UPI App'
            )}
          </p>
        </div>

        <div className="upi-qr-box">
          {qrDataUrl ? (
            <img src={qrDataUrl} alt={`UPI QR Code for ${INSTITUTE_INFO.upiId}`} className="upi-qr-img" />
          ) : (
            <div className="upi-qr-placeholder">Generating QR...</div>
          )}
          <span className="upi-scan-hint">Scan with PhonePe, Google Pay, Paytm or BHIM</span>
        </div>

        <div className="upi-id-bar">
          <div>
            <span className="upi-id-label">Official UPI ID</span>
            <strong className="upi-id-value">{INSTITUTE_INFO.upiId}</strong>
          </div>
          <button type="button" className="btn btn-outline btn-sm" onClick={handleCopyUpi}>
            {copied ? <Check size={15} /> : <Copy size={15} />}
            {copied ? 'Copied!' : 'Copy UPI'}
          </button>
        </div>

        <div className="upi-actions">
          <a href={upiUrl} className="btn btn-primary" style={{ width: '100%' }}>
            <Smartphone size={18} />
            Pay Now in UPI App
            <ExternalLink size={15} />
          </a>
          <a
            href={`https://wa.me/${INSTITUTE_INFO.whatsappNumber}?text=${encodeURIComponent(whatsappConfirmMsg)}`}
            target="_blank"
            rel="noreferrer"
            className="btn btn-whatsapp"
            style={{ width: '100%' }}
          >
            <MessageCircle size={18} />
            Send Payment Screenshot on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
