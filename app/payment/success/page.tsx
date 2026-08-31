'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import ErrorBoundary from '../../../components/ErrorBoundary';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import { trackPurchaseComplete } from '../../../utils/metaPixel';
import styles from './success.module.css';

export default function PaymentSuccessPage() {
  useEffect(() => {
    // Track successful payment conversion
    // You might want to get the actual payment amount from URL params or session storage
    const urlParams = new URLSearchParams(window.location.search);
    const amount = urlParams.get('amount');
    const currency = urlParams.get('currency') || 'USD';
    const service = urlParams.get('service') || 'VeBuild Service';
    
    // Track the purchase completion
    trackPurchaseComplete(
      amount ? parseFloat(amount) : 100, // Default amount if not provided
      currency,
      service
    );
    
    console.log('Meta Pixel: Tracked successful payment conversion');
  }, []);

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
          Payment Successful - VeBuild
        </h1>
        
        {/* Success Section */}
        <div className={styles.successPage}>
          <div className="container">
            <div className={styles.successContent}>
              <div className={styles.successIcon}>
                <div className={styles.checkmark}>✓</div>
              </div>
              
              <h2 className={styles.successTitle}>Payment Successful!</h2>
              <p className={styles.successMessage}>
                Thank you for your payment. Your transaction has been processed successfully.
              </p>
              
              <div className={styles.successDetails}>
                <div className={styles.detailItem}>
                  <strong>What happens next?</strong>
                  <ul>
                    <li>You will receive a confirmation email shortly</li>
                    <li>Our team will be in touch within 1-2 business days</li>
                    <li>We'll schedule a consultation to discuss your project requirements</li>
                  </ul>
                </div>
                
                <div className={styles.detailItem}>
                  <strong>Need immediate assistance?</strong>
                  <p>
                    If you have any questions or concerns, please don't hesitate to contact our support team.
                  </p>
                </div>
              </div>
              
              <div className={styles.actionButtons}>
                <Link href="/" className={styles.primaryBtn}>
                  Back to Home
                </Link>
                <Link href="/contact" className={styles.secondaryBtn}>
                  Contact Support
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
