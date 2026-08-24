'use client';
import dynamic from 'next/dynamic';
import styles from './payment.module.css';

export const PaymentForm = dynamic(() => import('./PaymentForm'), {
  ssr: false,
  loading: () => <div className={styles.loadingSpinner}>Loading payment form...</div>
});

export const QRPayment = dynamic(() => import('./QRPayment'), {
  ssr: false,
  loading: () => <div className={styles.loadingSpinner}>Loading QR payment...</div>
});
