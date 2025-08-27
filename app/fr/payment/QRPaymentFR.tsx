'use client';

import { useState } from 'react';
import styles from '../../payment/payment.module.css';

interface QRPaymentProps {
  amount: number;
  description: string;
  customerName: string;
  customerEmail: string;
  onBack: () => void;
}

export default function QRPaymentFR({ amount, description, customerName, customerEmail, onBack }: QRPaymentProps) {
  const [showQR, setShowQR] = useState(true);

  return (
    <div className={styles['customer-details-form']}>
      <div className={styles['form-header']}>
        <button
          onClick={onBack}
          className={styles['back-button']}
        >
          ← Retour aux Détails
        </button>
        <h3>Paiement QR - UPI & Union Pay</h3>
      </div>

      <div className={styles['payment-summary']}>
        <div className={styles['summary-row']}>
          <span>Client :</span>
          <span>{customerName}</span>
        </div>
        <div className={styles['summary-row']}>
          <span>Email :</span>
          <span>{customerEmail}</span>
        </div>
        <div className={styles['summary-row']}>
          <span>Montant :</span>
          <span>${(amount / 100).toFixed(2)} USD</span>
        </div>
        {description && (
          <div className={styles['summary-row']}>
            <span>Description :</span>
            <span>{description}</span>
          </div>
        )}
      </div>

      <div className={styles['form-section']}>
        <p className={styles.qrDescription}>
          Scannez le code QR ci-dessous pour payer instantanément avec UPI ou Union Pay
        </p>

        <button
          onClick={() => setShowQR(!showQR)}
          className={styles.qrToggleButton}
        >
          {showQR ? 'Masquer le Code QR' : 'Afficher le Code QR'}
        </button>

        {showQR && (
          <div className={styles.qrContainer}>
            <img
              src="/qr-code-upi.jpg"
              alt="Code QR UPI et Union Pay"
              className={styles.qrCode}
            />
            <p className={styles.qrInstructions}>
              Scannez avec votre application UPI ou votre portefeuille Union Pay pour compléter le paiement
            </p>
          </div>
        )}
      </div>

      <div className={styles['qr-payment-note']}>
        <p><strong>Important :</strong> Après avoir complété le paiement via votre application UPI ou Union Pay, veuillez nous envoyer un email à contact@vebuild.com avec votre confirmation de paiement et les détails de votre commande.</p>
      </div>
    </div>
  );
}
