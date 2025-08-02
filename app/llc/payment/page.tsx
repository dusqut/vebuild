'use client';

import dynamic from 'next/dynamic';
import ErrorBoundary from '../../../components/ErrorBoundary';
import QRNavbar from '../../../components/QRNavbar';
import QRFooter from '../../../components/QRFooter';
import { useEffect, useState } from 'react';

// Dynamically import the payment components to avoid SSR issues
const PaymentForm = dynamic(() => import('../../payment/PaymentForm'), {
  ssr: false,
  loading: () => <div className="loading-spinner">Loading payment form...</div>
});

interface LLCOrderData {
  businessName: string;
  state: string;
  businessType: string;
  package: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  services: string[];
}

export default function LLCPaymentPage() {
  const [orderData, setOrderData] = useState<LLCOrderData | null>(null);
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    // Retrieve LLC order data from localStorage
    const storedData = localStorage.getItem('llcOrderData');
    if (storedData) {
      const data: LLCOrderData = JSON.parse(storedData);
      setOrderData(data);
      
      // Calculate total amount based on package and services
      let total = 0;
      
      // Package pricing
      switch (data.package) {
        case 'starter':
          total = 119;
          break;
        case 'professional':
          total = 139;
          break;
        case 'premium':
          total = 377;
          break;
        default:
          total = 139; // Default to professional
      }
      
      // Add service costs
      if (data.services.includes('banking')) {
        total += 20;
      }
      if (data.services.includes('trademark')) {
        total += 100;
      }
      
      setTotalAmount(total);
    }
  }, []);

  if (!orderData) {
    return (
      <ErrorBoundary>
        <div className="llc-payment-page">
          <QRNavbar />
          <div className="container">
            <div className="payment-error">
              <h2>Order Information Missing</h2>
              <p>Please complete the LLC order form first.</p>
              <a href="/llc/order" className="btn-primary">Back to Order Form</a>
            </div>
          </div>
          <QRFooter />
        </div>
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <div className="llc-payment-page">
        <QRNavbar />
        
        <div className="payment-hero" style={{ paddingTop: '120px' }}>
          <div className="container" style={{ color: 'white' }}>
            <h1>Complete Your Missouri LLC Payment</h1>
            <p>Secure payment processing for your LLC formation</p>
          </div>
        </div>

        <div className="payment-content">
          <div className="container">
            <div className="payment-wrapper">
              
              {/* Order Summary */}
              <div className="order-summary-section">
                <div className="summary-card">
                  <h3>Order Summary</h3>
                  <table className="order-details-table" style={{ width: '100%', borderCollapse: 'collapse', color: 'white' }}>
                    <tbody>
                      <tr style={{ borderBottom: '1px solid #333' }}>
                        <td style={{ padding: '10px 0', fontWeight: 'bold' }}>Business Name:</td>
                        <td style={{ padding: '10px 0', textAlign: 'right' }}>{orderData.businessName}</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid #333' }}>
                        <td style={{ padding: '10px 0', fontWeight: 'bold' }}>State:</td>
                        <td style={{ padding: '10px 0', textAlign: 'right' }}>Missouri</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid #333' }}>
                        <td style={{ padding: '10px 0', fontWeight: 'bold' }}>Package:</td>
                        <td style={{ padding: '10px 0', textAlign: 'right' }}>{orderData.package.charAt(0).toUpperCase() + orderData.package.slice(1)}</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid #333' }}>
                        <td style={{ padding: '10px 0', fontWeight: 'bold' }}>Contact:</td>
                        <td style={{ padding: '10px 0', textAlign: 'right' }}>{orderData.firstName} {orderData.lastName}</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid #333' }}>
                        <td style={{ padding: '10px 0', fontWeight: 'bold' }}>Email:</td>
                        <td style={{ padding: '10px 0', textAlign: 'right' }}>{orderData.email}</td>
                      </tr>
                      
                      {orderData.services.length > 0 && (
                        <>
                          <tr style={{ borderBottom: '1px solid #333' }}>
                            <td colSpan={2} style={{ padding: '15px 0 10px 0' }}>
                              <h4 style={{ margin: 0, color: 'white' }}>Additional Services:</h4>
                            </td>
                          </tr>
                          {orderData.services.map((service, index) => (
                            <tr key={index} style={{ borderBottom: '1px solid #333' }}>
                              <td style={{ padding: '8px 0', fontWeight: 'bold' }}>
                                {service === 'banking' ? 'Business Banking Setup' : 'Trademark Search'}
                              </td>
                              <td style={{ padding: '8px 0', textAlign: 'right', color: '#16a085' }}>
                                +${service === 'banking' ? '20' : '100'}
                              </td>
                            </tr>
                          ))}
                        </>
                      )}
                      
                      <tr style={{ borderTop: '2px solid #16a085', backgroundColor: 'rgba(22, 160, 133, 0.1)' }}>
                        <td style={{ padding: '15px 0', fontSize: '1.2rem', fontWeight: 'bold' }}>Total Amount:</td>
                        <td style={{ padding: '15px 0', textAlign: 'right', fontSize: '1.2rem', fontWeight: 'bold', color: '#16a085' }}>
                          ${totalAmount}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Payment Form */}
              <div className="payment-form-section">
                <div className="payment-form-wrapper">
                  <h3>Payment Information</h3>
                  <p>Complete your Missouri LLC formation payment below</p>
                  <PaymentForm />
                </div>
              </div>
              
            </div>
          </div>
        </div>

        <QRFooter />
      </div>
    </ErrorBoundary>
  );
}
