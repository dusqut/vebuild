import ErrorBoundary from '../../components/ErrorBoundary';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import styles from './payment.module.css';
import { PaymentForm } from './PaymentClientComponents';

export default function PaymentPage() {
  return (
    <ErrorBoundary>
      <div className="page">
        <Navbar />
        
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
          VeBuild Payment Portal - Secure Online Payments
        </h1>
        
        {/* Payment Section */}
        <div className={styles.paymentPage}>
          <div className="container">
            <div className={styles.paymentHeader}>
              <h2 className={styles.paymentTitle}>Confirm & Pay</h2>
            </div>
            
            <div className={styles.paymentContent}>
              <div className={styles.paymentInfo}>
                <div className={styles.infoCard}>
                  <h3>Payment Details</h3>
                  <div className={styles.paymentFeatures}>
                    <div className={styles.featureItem}>
                      <span className={styles.featureIcon}>🔒</span>
                      <span>256-bit SSL encryption</span>
                    </div>
                    <div className={styles.featureItem}>
                      <span className={styles.featureIcon}>💳</span>
                      <span>All major cards accepted</span>
                    </div>
                    <div className={styles.featureItem}>
                      <span className={styles.featureIcon}>⚡</span>
                      <span>Instant processing</span>
                    </div>
                    <div className={styles.featureItem}>
                      <span className={styles.featureIcon}>🛡️</span>
                      <span>PCI DSS compliant</span>
                    </div>
                  </div>
                </div>
                
                <div className={styles.infoCard}>
                  <h3>Need Help?</h3>
                  <p>
                    If you encounter any issues with your payment or have questions about our services, 
                    please don't hesitate to contact our support team.
                  </p>
                  <a href="/contact" className={styles.supportLink}>Contact Support</a>
                </div>
              </div>
              
              <div className={styles.paymentFormContainer}>
                <PaymentForm />
              </div>
            </div>
          </div>
        </div>
        
        <Footer />
      </div>
    </ErrorBoundary>
  );
}
