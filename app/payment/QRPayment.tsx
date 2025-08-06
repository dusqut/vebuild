'use client';

import { useState } from 'react';
import styles from './payment.module.css';

interface QRPaymentProps {
  amount: number;
  description: string;
  customerName: string;
  customerEmail: string;
  onBack: () => void;
}

export default function QRPayment({ amount, description, customerName, customerEmail, onBack }: QRPaymentProps) {
  const [showQR, setShowQR] = useState(true);

  return (
    <div className={styles['customer-details-form']}>
      <div className={styles['form-header']}>
        <button 
          onClick={onBack} 
          className={styles['back-button']}
        >
          ← Back to Details
        </button>
        <h3>QR Pay - UPI & Union Pay</h3>
      </div>

      <div className={styles['payment-summary']}>
        <div className={styles['summary-row']}>
          <span>Customer:</span>
          <span>{customerName}</span>
        </div>
        <div className={styles['summary-row']}>
          <span>Email:</span>
          <span>{customerEmail}</span>
        </div>
        <div className={styles['summary-row']}>
          <span>Amount:</span>
          <span>${(amount / 100).toFixed(2)} USD</span>
        </div>
        {description && (
          <div className={styles['summary-row']}>
            <span>Description:</span>
            <span>{description}</span>
          </div>
        )}
      </div>
      
      <div className={styles['form-section']}>
        <p className={styles.qrDescription}>
          Scan the QR code below to pay instantly using UPI or Union Pay
        </p>
        
        <button 
          onClick={() => setShowQR(!showQR)}
          className={styles.qrToggleButton}
        >
          {showQR ? 'Hide QR Code' : 'Show QR Code'}
        </button>

        {showQR && (
          <div className={styles.qrContainer}>
            <img 
              src="/qr-code-upi.jpg" 
              alt="UPI and Union Pay QR Code" 
              className={styles.qrCode}
            />
            <p className={styles.qrInstructions}>
              Scan with your UPI app or Union Pay wallet to complete the payment
            </p>
          </div>
        )}
      </div>

      <div className={styles['qr-payment-note']}>
        <p><strong>Important:</strong> After completing the payment through your UPI or Union Pay app, please email us at contact@vebuild.com with your payment confirmation and order details.</p>
      </div>
    </div>
  );
}
