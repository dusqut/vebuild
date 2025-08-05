'use client';

import { useState } from 'react';
import styles from './payment.module.css';

export default function QRPayment() {
  const [showQR, setShowQR] = useState(false);

  return (
    <div className={styles.infoCard}>
      <h3>QR Pay - UPI & Union Pay</h3>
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
            Scan with your UPI app or Union Pay wallet
          </p>
        </div>
      )}
    </div>
  );
}
