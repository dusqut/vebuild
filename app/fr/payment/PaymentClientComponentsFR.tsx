'use client';
import dynamic from 'next/dynamic';
import styles from '../../payment/payment.module.css';

export const PaymentFormFR = dynamic(() => import('./PaymentFormFR'), {
  ssr: false,
  loading: () => <div className={styles.loadingSpinner}>Chargement du formulaire de paiement...</div>
});

export const QRPaymentFR = dynamic(() => import('./QRPaymentFR'), {
  ssr: false,
  loading: () => <div className={styles.loadingSpinner}>Chargement du paiement QR...</div>
});
