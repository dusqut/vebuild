import Link from 'next/link';
import SiteShell from '@/components/layout/SiteShell';
import styles from './payment.module.css';
import { PaymentForm } from './PaymentClientComponents';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Client Payment Portal',
  description:
    'Secure invoice and milestone payment portal for VeBuild clients.',
  path: '/payment',
  noIndex: true,
});

export default function PaymentPage() {
  return (
    <SiteShell>
      <div className={styles.paymentPage}>
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className={styles.paymentHeader}>
            <h1 className={styles.paymentTitle}>Client Payment Portal</h1>
          </div>

          <div className={styles.paymentContent}>
            <div className={styles.paymentInfo}>
              <div className={styles.infoCard}>
                <h2>Payment Details</h2>
                <div className={styles.paymentFeatures}>
                  <div className={styles.featureItem}>
                    <span>256-bit SSL encrypted checkout</span>
                  </div>
                  <div className={styles.featureItem}>
                    <span>Processed securely via Stripe</span>
                  </div>
                  <div className={styles.featureItem}>
                    <span>Instant confirmation receipt</span>
                  </div>
                </div>
              </div>

              <div className={styles.infoCard}>
                <h2>Need Assistance?</h2>
                <p>
                  If you have any questions about an invoice or milestone
                  payment, contact VeBuild directly.
                </p>
                <Link href="/contact" className={styles.supportLink}>
                  Contact Support
                </Link>
              </div>
            </div>

            <div className={styles.paymentFormContainer}>
              <PaymentForm />
            </div>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
