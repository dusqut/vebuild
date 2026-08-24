import ErrorBoundary from '../../../components/ErrorBoundary';
import NavbarFR from '../../../components/NavbarFR';
import Footer from '../../../components/FooterFR';
import styles from '../../payment/payment.module.css';
import { PaymentFormFR } from './PaymentClientComponentsFR';

export default function PaymentPageFR() {
  return (
    <ErrorBoundary>
      <div className="page">
        <NavbarFR />

        {/* SEO H1 */}
        <h1 style={{
          position: 'absolute',
          left: '-9999px',
          width: '1px',
          height: '1px',
          overflow: 'hidden'
        }}>
          Portail de Paiement VeBuild - Paiements en Ligne Sécurisés
        </h1>

        {/* Payment Section */}
        <div className={styles.paymentPage}>
          <div className="container">
            <div className={styles.paymentHeader}>
              <h2 className={styles.paymentTitle}>Confirmer et Payer</h2>
            </div>

            <div className={styles.paymentContent}>
              <div className={styles.paymentInfo}>
                <div className={styles.infoCard}>
                  <h3>Détails du Paiement</h3>
                  <div className={styles.paymentFeatures}>
                    <div className={styles.featureItem}>
                      <span className={styles.featureIcon}>🔒</span>
                      <span>Chiffrement SSL 256 bits</span>
                    </div>
                    <div className={styles.featureItem}>
                      <span className={styles.featureIcon}>💳</span>
                      <span>Toutes les principales cartes acceptées</span>
                    </div>
                    <div className={styles.featureItem}>
                      <span className={styles.featureIcon}>⚡</span>
                      <span>Traitement instantané</span>
                    </div>
                    <div className={styles.featureItem}>
                      <span className={styles.featureIcon}>🛡️</span>
                      <span>Conforme PCI DSS</span>
                    </div>
                  </div>
                </div>

                <div className={styles.infoCard}>
                  <h3>Besoin d'Aide ?</h3>
                  <p>
                    Si vous rencontrez des problèmes avec votre paiement ou si vous avez des questions concernant nos services,
                    n'hésitez pas à contacter notre équipe d'assistance.
                  </p>
                  <a href="/fr/contact" className={styles.supportLink}>Contacter l'Assistance</a>
                </div>
              </div>

              <div className={styles.paymentFormContainer}>
                <PaymentFormFR />
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </ErrorBoundary>
  );
}
