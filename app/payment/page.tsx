import dynamic from 'next/dynamic';
import ErrorBoundary from '../../components/ErrorBoundary';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import styles from './payment.module.css';

// Dynamically import the payment components to avoid SSR issues
const PaymentForm = dynamic(() => import('./PaymentForm'), {
  ssr: false,
  loading: () => <div className={styles.loadingSpinner}>Loading payment form...</div>
});

export default function PaymentPage() {
  return (
    <ErrorBoundary>
      <div className="page">
        <Navbar />
        
        {/* SEO H1 */}
        <h1 style={{ 
          position: 'absolute', 
          left: '-9999px', 
          width: '1px', 
          height: '1px', 
          overflow: 'hidden' 
        }}>
          VeBuild Payment Portal - Secure Online Payments
        </h1>
        
        {/* Payment Section */}
        <div className={styles.paymentPage}>
          <div className="container">
            <div className={styles.paymentHeader}>
              <h2 className={styles.paymentTitle}>Complete Your Payment</h2>
              <p className={styles.paymentSubtitle}>
                Secure payment processing powered by Stripe
              </p>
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
                  <h3>QR Pay - UPI & Union Pay</h3>
                  <p className={styles.qrDescription}>
                    Scan the QR code below to pay instantly using UPI or Union Pay
                  </p>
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
