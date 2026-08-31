'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import ErrorBoundary from '../../../../components/ErrorBoundary';
import NavbarFR from '../../../../components/NavbarFR';
import Footer from '../../../../components/Footer';
import { trackPurchaseComplete } from '../../../../utils/metaPixel';
import styles from './success.module.css';

export default function PaymentSuccessPageFR() {
  useEffect(() => {
    // Track successful payment conversion
    // You might want to get the actual payment amount from URL params or session storage
    const urlParams = new URLSearchParams(window.location.search);
    const amount = urlParams.get('amount');
    const currency = urlParams.get('currency') || 'USD';
    const service = urlParams.get('service') || 'Service VeBuild';

    // Track the purchase completion
    trackPurchaseComplete(
      amount ? parseFloat(amount) : 100, // Default amount if not provided
      currency,
      service
    );

    console.log('Meta Pixel: Conversion de paiement réussi suivi');
  }, []);

  return (
    <ErrorBoundary>
      <div className="page">
        <NavbarFR />

        {/* SEO H1 */}
        <h1 style={{
          position: 'absolute',
          width: '1px',
          height: '1px',
          padding: 0,
          margin: '-1px',
          overflow: 'hidden',
          clip: 'rect(0, 0, 0, 0)',
          whiteSpace: 'nowrap',
          border: 0
        }}>
          Paiement Réussi - VeBuild
        </h1>

        {/* Success Section */}
        <div className={styles.successPage}>
          <div className="container">
            <div className={styles.successContent}>
              <div className={styles.successIcon}>
                <div className={styles.checkmark}>✓</div>
              </div>

              <h2 className={styles.successTitle}>Paiement Réussi !</h2>
              <p className={styles.successMessage}>
                Merci pour votre paiement. Votre transaction a été traitée avec succès.
              </p>

              <div className={styles.successDetails}>
                <div className={styles.detailItem}>
                  <strong>Que se passe-t-il ensuite ?</strong>
                  <ul>
                    <li>Vous recevrez un email de confirmation sous peu</li>
                    <li>Notre équipe vous contactera dans les 1-2 jours ouvrables</li>
                    <li>Nous programmerons une consultation pour discuter de vos besoins en projet</li>
                  </ul>
                </div>

                <div className={styles.detailItem}>
                  <strong>Assistance immédiate nécessaire ?</strong>
                  <p>
                    Si vous avez des questions ou des préoccupations, n'hésitez pas à contacter notre équipe d'assistance.
                  </p>
                </div>
              </div>

              <div className={styles.actionButtons}>
                <Link href="/fr" className={styles.primaryBtn}>
                  Retour à l'Accueil
                </Link>
                <Link href="/fr/contact" className={styles.secondaryBtn}>
                  Contacter l'Assistance
                </Link>
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </ErrorBoundary>
  );
}
