'use client';

import React, { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import styles from './payment.module.css';
import QRPayment from './QRPayment';

// Initialize Stripe
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

// Payment method types
type PaymentMethod = 'card' | 'apple-pay' | 'google-pay' | 'crypto' | 'qr-pay';

// Crypto wallet addresses (from Footer.tsx)
const cryptoWallets = {
  'USDT (Optimism)': '0x6b185ec0e5d79816fdb07496b2e0149d1119677b',
  'USDT (BEP20)': '0x6b185ec0e5d79816fdb07496b2e0149d1119677b',
  'USDC (Sui)': '0xa23dc39e663e17c4c28d47c19450dc59d80d0036b01060757f0c9b13c7b080ec'
};

// Payment method selection component
function PaymentMethodSelector({ onMethodSelect, isLLCPayment = false }: { onMethodSelect: (method: PaymentMethod) => void; isLLCPayment?: boolean }) {
  return (
    <div className={styles['payment-method-selector']}>
      <div className={styles['selector-header']}>
        <h2>Choose Your Payment Method</h2>
      </div>
      
      <div className={styles['payment-methods-grid']}>
        <button 
          className={styles['payment-method-option']}
          onClick={() => onMethodSelect('card')}
        >
          <div className={styles['payment-method-icon']}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
              <line x1="1" y1="10" x2="23" y2="10"/>
            </svg>
          </div>
          <div className={styles['payment-method-info']}>
            <h4>Credit/Debit Card</h4>
            <p>Visa, Mastercard, American Express</p>
          </div>
          <div className={styles['payment-method-arrow']}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9,18 15,12 9,6"/>
            </svg>
          </div>
        </button>

        <button 
          className={styles['payment-method-option']}
          onClick={() => onMethodSelect('apple-pay')}
        >
          <div className={`${styles['payment-method-icon']} ${styles['apple-pay-icon']}`}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
            </svg>
          </div>
          <div className={styles['payment-method-info']}>
            <h4>Apple Pay</h4>
            <p>Pay with Touch ID or Face ID</p>
          </div>
          <div className={styles['payment-method-arrow']}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9,18 15,12 9,6"/>
            </svg>
          </div>
        </button>

        <button 
          className={styles['payment-method-option']}
          onClick={() => onMethodSelect('google-pay')}
        >
          <div className={`${styles['payment-method-icon']} ${styles['google-pay-icon']}`}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"/>
            </svg>
          </div>
          <div className={styles['payment-method-info']}>
            <h4>Google Pay</h4>
            <p>Fast and secure payments</p>
          </div>
          <div className={styles['payment-method-arrow']}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9,18 15,12 9,6"/>
            </svg>
          </div>
        </button>

        <button 
          className={styles['payment-method-option']}
          onClick={() => onMethodSelect('crypto')}
        >
          <div className={styles['discount-badge']}>2% OFF</div>
          <div className={`${styles['payment-method-icon']} ${styles['crypto-icon']}`}>
            <svg width="32" height="32" viewBox="0 0 32 32" fill="currentColor">
              <path d="M16 32C7.163 32 0 24.837 0 16S7.163 0 16 0s16 7.163 16 16-7.163 16-16 16zm7.189-17.98c.314-2.096-1.283-3.223-3.465-3.975l.708-2.84-1.728-.43-.69 2.765c-.454-.114-.92-.22-1.385-.326l.695-2.783L15.596 6l-.708 2.839c-.376-.086-.746-.17-1.104-.26l.002-.009-2.384-.595-.46 1.846s1.283.294 1.256.312c.7.175.826.638.805 1.006l-.806 3.235c.048.012.11.03.18.057l-.183-.045-1.13 4.532c-.086.212-.303.531-.793.41.017.025-1.256-.313-1.256-.313l-.858 1.978 2.25.561c.418.105.828.215 1.231.318l-.715 2.872 1.727.43.708-2.84c.472.127.93.245 1.378.357l-.706 2.828 1.728.43.715-2.866c2.948.558 5.164.333 6.097-2.333.752-2.146-.037-3.385-1.588-4.192 1.13-.26 1.98-1.003 2.207-2.538zm-3.95 5.538c-.533 2.147-4.148.986-5.32.695l.95-3.805c1.172.293 4.929.872 4.37 3.11zm.535-5.569c-.487 1.953-3.495.96-4.47.717l.86-3.45c.975.243 4.118.696 3.61 2.733z"/>
            </svg>
          </div>
          <div className={styles['payment-method-info']}>
            <h4>Cryptocurrency</h4>
            <p>USDT, USDC supported • 2% Discount Applied</p>
          </div>
          <div className={styles['payment-method-arrow']}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9,18 15,12 9,6"/>
            </svg>
          </div>
        </button>
        
        <button 
          className={styles['payment-method-option']}
          onClick={() => onMethodSelect('qr-pay')}
        >
          <div className={`${styles['payment-method-icon']} ${styles['qr-pay-icon']}`}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="5" height="5"/>
              <rect x="16" y="3" width="5" height="5"/>
              <rect x="3" y="16" width="5" height="5"/>
              <path d="M21 16h-3a2 2 0 0 0-2 2v3"/>
              <path d="M21 21v.01"/>
              <path d="M12 7v3a2 2 0 0 1-2 2H7"/>
              <path d="M3 12h.01"/>
              <path d="M12 3h.01"/>
              <path d="M12 16v.01"/>
              <path d="M16 12h1"/>
              <path d="M21 12v.01"/>
              <path d="M12 21v-1"/>
            </svg>
          </div>
          <div className={styles['payment-method-info']}>
            <h4>QR Pay - UPI & Union Pay</h4>
            <p>Scan QR code to pay with UPI, Union Pay, or Lanka QR</p>
          </div>
          <div className={styles['payment-method-arrow']}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9,18 15,12 9,6"/>
            </svg>
          </div>
        </button>

      </div>
      
      <div className={styles['security-badge']}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        </svg>
        <span>All payments are secured with 256-bit SSL encryption</span>
      </div>
    </div>
  );
}

// Crypto payment component
function CryptoPayment({ amount, description, customerName, customerEmail, onBack }: {
  amount: number;
  description: string;
  customerName: string;
  customerEmail: string;
  onBack: () => void;
}) {
  const [selectedWallet, setSelectedWallet] = useState<string | null>(null);
  const [paymentSent, setPaymentSent] = useState(false);

  // Calculate 2% discount for crypto payments
  const discountedAmount = Math.round(amount * 0.98);
  const savings = amount - discountedAmount;

  const handleCryptoClick = (address: string) => {
    navigator.clipboard.writeText(address).then(() => {
      alert(`Copied to clipboard: ${address}`);
    });
  };

  if (paymentSent) {
    return (
      <div className={styles['crypto-success']}>
        <div className={styles['success-icon']}>✅</div>
        <h3>Payment Instructions Sent!</h3>
        <p>
          We've received your payment request. Please send the payment using the copied wallet address 
          and email us the transaction hash at projects@vebuild.com for confirmation.
        </p>
        <button onClick={onBack} className={styles['back-button']}>
          Make Another Payment
        </button>
      </div>
    );
  }

  return (
    <div className={styles['crypto-payment']}>
      <div className={styles['crypto-header']}>
        <button onClick={onBack} className={styles['back-button']}>← Back</button>
        <h3>Cryptocurrency Payment</h3>
      </div>

      <div className={styles['payment-summary']}>
        <div className={styles['summary-row']}>
          <span>Original Amount:</span>
          <span>${(amount / 100).toFixed(2)} USD</span>
        </div>
        <div className={styles['summary-row']} style={{color: '#16a085', fontWeight: 'bold'}}>
          <span>Crypto Discount (2% OFF):</span>
          <span>-${(savings / 100).toFixed(2)} USD</span>
        </div>
        <div className={styles['summary-row']} style={{fontSize: '1.1rem', fontWeight: 'bold'}}>
          <span>Final Amount:</span>
          <span className={styles['amount-display']}>${(discountedAmount / 100).toFixed(2)} USD</span>
        </div>
        {description && (
          <div className={styles['summary-row']}>
            <span>Description:</span>
            <span>{description}</span>
          </div>
        )}
        <div className={styles['summary-row']}>
          <span>Customer:</span>
          <span>{customerName} ({customerEmail})</span>
        </div>
      </div>

      <div className={styles['crypto-instructions']}>
        <h4>Payment Instructions:</h4>
        <ol>
          <li>Select a cryptocurrency wallet below</li>
          <li>Click to copy the wallet address</li>
          <li>Send <strong>${(discountedAmount / 100).toFixed(2)} USD</strong> worth of the selected cryptocurrency (2% discount applied!)</li>
          <li>Email the transaction hash to <strong>projects@vebuild.com</strong></li>
        </ol>
      </div>

      <div className={styles['crypto-wallets']}>
        <h4>Available Wallets:</h4>
        {Object.entries(cryptoWallets).map(([currency, address]) => (
          <div key={currency} className={styles['wallet']}>
            <div className={styles['wallet-header']}>
              <strong>{currency}</strong>
            </div>
            <button 
              className={styles['crypto-address']} 
              onClick={() => handleCryptoClick(address)}
            >
              <span>{address.slice(0, 6)}...{address.slice(-4)}</span>
              <svg fill="#ffffff" height="16px" width="16px" viewBox="0 0 488.3 488.3">
                <g>
                  <path d="M314.25,85.4h-227c-21.3,0-38.6,17.3-38.6,38.6v325.7c0,21.3,17.3,38.6,38.6,38.6h227c21.3,0,38.6-17.3,38.6-38.6V124C352.75,102.7,335.45,85.4,314.25,85.4z M325.75,449.6c0,6.4-5.2,11.6-11.6,11.6h-227c-6.4,0-11.6-5.2-11.6-11.6V124c0-6.4,5.2-11.6,11.6-11.6h227c6.4,0,11.6,5.2,11.6,11.6V449.6z"/>
                  <path d="M400.65,0h-227c-21.3,0-38.6,17.3-38.6,38.6c0,7.5,6,13.5,13.5,13.5s13.5-6,13.5-13.5c0-6.4,5.2-11.6,11.6-11.6h227c6.4,0,11.6,5.2,11.6,11.6v325.7c0,6.4-5.2,11.6-11.6,11.6c-7.5,0-13.5,6,13.5-13.5s6,13.5,13.5,13.5c21.3,0,38.6-17.3,38.6-38.6V38.6C439.15,17.3,421.85,0,400.65,0z"/>
                </g>
              </svg>
            </button>
          </div>
        ))}
      </div>

      <button 
        onClick={() => setPaymentSent(true)}
        className={styles['confirm-crypto-button']}
      >
        I've Sent the Payment
      </button>
    </div>
  );
}

// Payment form component
function CheckoutForm({
  elementsClientSecret,
  setElementsClientSecret,
}: {
  elementsClientSecret: string | null;
  setElementsClientSecret: (v: string | null) => void;
}) {
  const stripe = useStripe();
  const elements = useElements();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [amount, setAmount] = useState(100); // Default amount in cents ($1.00)
  const [description, setDescription] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<PaymentMethod | null>(null);
  const [showPaymentDetails, setShowPaymentDetails] = useState(false);
  const [hasLLCOrderData, setHasLLCOrderData] = useState(false);
  const [isLLCPayment, setIsLLCPayment] = useState(false);
  // Wallet (Apple / Google Pay) init state (client secret lifted to parent)
  const [initializingWalletPI, setInitializingWalletPI] = useState(false);

  // Detect if we're on the LLC payment page
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const hostname = window.location.hostname;
      const isLLC = hostname === 'llc.vebuild.com' || hostname.includes('llc.vebuild.com');
      setIsLLCPayment(isLLC);
    }
  }, []);

  // Load LLC order data and auto-populate fields
  useEffect(() => {
    // Check for amount and description query params (e.g., /payment?amount=29&description=...)
    if (typeof window !== 'undefined') {
      try {
        const params = new URLSearchParams(window.location.search);
        const amt = params.get('amount');
        if (amt) {
          const parsed = parseFloat(amt);
          if (!isNaN(parsed) && parsed > 0) {
            // Only set if not already overridden by LLC order data later
            setAmount(Math.round(parsed * 100));
          }
        }
        const desc = params.get('description');
        if (desc) {
          // Only set description here; LLC flow will override description later if present
          setDescription(desc);
        }
      } catch (err) {
        // ignore malformed query
      }
    }

    const llcOrderData = localStorage.getItem('llcOrderData');
    if (llcOrderData) {
      try {
        const orderData = JSON.parse(llcOrderData);
        setHasLLCOrderData(true);
        
        // Calculate total amount based on package and services
        let total = 0;
        
        // Package pricing
        switch (orderData.package) {
          case 'starter':
            total = 124;
            break;
          case 'professional':
            total = 139;
            break;
          case 'premium':
            total = 477;
            break;
          default:
            total = 139; // Default to professional
        }
        
        // Add service costs
        if (orderData.services.includes('banking')) {
          total += 20;
        }
        if (orderData.services.includes('trademark')) {
          total += 100;
        }
        
        // Set the calculated amount (convert to cents for Stripe)
        setAmount(total * 100);
        
        // Pre-populate customer information
        setCustomerName(`${orderData.firstName} ${orderData.lastName}`);
        setCustomerEmail(orderData.email);
        
        // Set description based on package
        setDescription(`Missouri LLC Formation - ${orderData.package.charAt(0).toUpperCase() + orderData.package.slice(1)} Package for ${orderData.businessName}`);
        
      } catch (error) {
        console.error('Error parsing LLC order data:', error);
      }
    }
  }, []);

  const handlePaymentMethodSelect = (method: PaymentMethod) => {
    setSelectedPaymentMethod(method);
    // For all methods, we need to collect customer details first
    setShowPaymentDetails(false);
  };

  const handleCustomerDetailsSubmit = () => {
    if (!customerEmail || !customerName || amount < 50) {
      setError('Please fill in all required fields and ensure minimum amount is $0.50');
      return;
    }
    setShowPaymentDetails(true);
    setError(null);
    // Reset wallet intent state when moving forward
    if (selectedPaymentMethod === 'apple-pay' || selectedPaymentMethod === 'google-pay') {
      setElementsClientSecret(null);
    }
  };

  // When user proceeds to payment step for Apple/Google Pay create PaymentIntent early so PaymentElement can mount
  useEffect(() => {
    (async () => {
      if (!showPaymentDetails) return;
      if (!(selectedPaymentMethod === 'apple-pay' || selectedPaymentMethod === 'google-pay')) return;
      if (elementsClientSecret || initializingWalletPI) return;
      if (!customerEmail || !customerName || amount < 50) return;
      setInitializingWalletPI(true);
      try {
        const response = await fetch('/api/create-payment-intent', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            amount,
            description,
            customer_email: customerEmail,
            customer_name: customerName,
          }),
        });
        const data = await response.json();
        if (!response.ok || data.error || !data.clientSecret) {
          setError(data.error || 'Failed to initialize wallet payment.');
        } else {
          setElementsClientSecret(data.clientSecret);
        }
      } catch (e: any) {
        setError('Network error creating wallet payment.');
      } finally {
        setInitializingWalletPI(false);
      }
    })();
  }, [showPaymentDetails, selectedPaymentMethod, elementsClientSecret, amount, description, customerEmail, customerName, initializingWalletPI, setElementsClientSecret]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);

    if (!stripe || !elements) {
      setError('Stripe has not loaded yet. Please try again.');
      return;
    }

    if (!customerEmail || !customerName || amount < 50) {
      setError('Please fill in all required fields and ensure minimum amount is $0.50');
      return;
    }

    setIsLoading(true);

    try {
      // Handle different payment methods
      if (selectedPaymentMethod === 'apple-pay' || selectedPaymentMethod === 'google-pay') {
        if (!elementsClientSecret) {
          setError('Payment is still initializing. Please wait a moment and try again.');
          setIsLoading(false);
          return;
        }
        const result = await stripe.confirmPayment({
          elements,
          clientSecret: elementsClientSecret,
          confirmParams: { return_url: `${window.location.origin}/payment/success` },
        });
        if (result.error) {
          if (selectedPaymentMethod === 'apple-pay' && /apple pay/i.test(result.error.message || '')) {
            setError('Apple Pay unavailable: ensure domain verified and use Safari on a supported device with an active card.');
          } else {
            setError(result.error.message || 'Wallet payment failed.');
          }
        } else {
          setSuccess(true);
        }
      } else {
        // Handle regular card payment
        const cardElement = elements.getElement(CardElement);
        if (!cardElement) {
          setError('Card element not found.');
          setIsLoading(false);
          return;
        }

        // Create payment intent for card payment
        let response: Response;
        try {
          response = await fetch('/api/create-payment-intent', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            amount,
            description,
            customer_email: customerEmail,
            customer_name: customerName,
          }),
        });
        } catch (netErr) {
          setError('Network error while preparing payment. Please retry.');
          setIsLoading(false);
          return;
        }

        const { clientSecret, error: backendError } = await response.json();

        if (backendError) {
          setError(backendError);
          setIsLoading(false);
          return;
        }

        // Confirm payment with card
        const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
          payment_method: {
            card: cardElement,
            billing_details: {
              name: customerName,
              email: customerEmail,
            },
          },
        });

        if (stripeError) {
          setError(stripeError.message || 'An error occurred during payment.');
        } else if (paymentIntent && paymentIntent.status === 'succeeded') {
          setSuccess(true);
          setError(null);
        }
      }
    } catch (err) {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <div className={styles['success-message']}>
        <div className={styles['success-icon']}>✅</div>
        <h3>Payment Successful!</h3>
        <p>Thank you for your payment. You will receive a confirmation email shortly.</p>
        <button 
          onClick={() => {
            setSuccess(false);
            setAmount(100);
            setDescription('');
            setCustomerEmail('');
            setCustomerName('');
            setSelectedPaymentMethod(null);
            setShowPaymentDetails(false);
          }}
          className={styles['new-payment-btn']}
        >
          Make Another Payment
        </button>
      </div>
    );
  }

  // Step 1: Payment method selection
  if (!selectedPaymentMethod) {
    return <PaymentMethodSelector onMethodSelect={handlePaymentMethodSelect} isLLCPayment={isLLCPayment} />;
  }

  // Step 2: Crypto payment flow
  if (selectedPaymentMethod === 'crypto') {
    if (!showPaymentDetails) {
      // Show customer details form for crypto
      return (
        <div className={styles['customer-details-form']}>
          <div className={styles['form-header']}>
            <button 
              onClick={() => setSelectedPaymentMethod(null)} 
              className={styles['back-button']}
            >
              ← Back to Payment Methods
            </button>
            <h3>Payment Details</h3>
          </div>

          {error && (
            <div className={styles['error-message']}>
              <span className={styles['error-icon']}>⚠️</span>
              {error}
            </div>
          )}

          <div className={styles['form-section']}>
            <h4>Customer Information</h4>
            <div className={styles['form-row']}>
              <div className={styles['form-group']}>
                <label htmlFor="customerName">Full Name *</label>
                <input
                  id="customerName"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                />
              </div>
              <div className={styles['form-group']}>
                <label htmlFor="customerEmail">Email Address *</label>
                <input
                  id="customerEmail"
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>
          </div>

          <div className={styles['form-section']}>
            <h4>Payment Details</h4>
            <div className={styles['form-row']}>
              <div className={styles['form-group']}>
                <label htmlFor="amount">Amount (USD) *</label>
                <div className={styles['amount-input']}>
                  <span className={styles['currency-symbol']}>$</span>
                  <input
                    id="amount"
                    type="number"
                    min="0.50"
                    step="0.01"
                    value={amount / 100}
                    onChange={(e) => setAmount(Math.round(parseFloat(e.target.value) * 100))}
                    placeholder="0.00"
                    readOnly={hasLLCOrderData}
                    disabled={hasLLCOrderData}
                    style={hasLLCOrderData ? { backgroundColor: '#f5f5f5', cursor: 'not-allowed' } : {}}
                    required
                  />
                </div>
                {hasLLCOrderData && (
                  <small style={{ color: '#666', fontSize: '0.85rem' }}>
                    Amount automatically calculated from your LLC order
                  </small>
                )}
              </div>
              <div className={styles['form-group']}>
                <label htmlFor="description">Description (Optional)</label>
                <input
                  id="description"
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="What is this payment for?"
                />
              </div>
            </div>
          </div>

          <button
            onClick={handleCustomerDetailsSubmit}
            className={styles['continue-button']}
          >
            Continue to Crypto Payment
          </button>
        </div>
      );
    }

    return (
      <CryptoPayment
        amount={amount}
        description={description}
        customerName={customerName}
        customerEmail={customerEmail}
        onBack={() => setShowPaymentDetails(false)}
      />
    );
  }

  // Step 2.5: QR Pay payment flow
  if (selectedPaymentMethod === 'qr-pay') {
    if (!showPaymentDetails) {
      // Show customer details form for QR Pay
      return (
        <div className={styles['customer-details-form']}>
          <div className={styles['form-header']}>
            <button 
              onClick={() => setSelectedPaymentMethod(null)} 
              className={styles['back-button']}
            >
              ← Back to Payment Methods
            </button>
            <h3>Payment Details</h3>
          </div>

          {error && (
            <div className={styles['error-message']}>
              <span className={styles['error-icon']}>⚠️</span>
              {error}
            </div>
          )}

          <div className={styles['form-section']}>
            <h4>Customer Information</h4>
            <div className={styles['form-row']}>
              <div className={styles['form-group']}>
                <label htmlFor="customerName">Full Name *</label>
                <input
                  id="customerName"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                />
              </div>
              <div className={styles['form-group']}>
                <label htmlFor="customerEmail">Email Address *</label>
                <input
                  id="customerEmail"
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>
          </div>

          <div className={styles['form-section']}>
            <h4>Payment Details</h4>
            <div className={styles['form-row']}>
              <div className={styles['form-group']}>
                <label htmlFor="amount">Amount (USD) *</label>
                <div className={styles['amount-input']}>
                  <span className={styles['currency-symbol']}>$</span>
                  <input
                    id="amount"
                    type="number"
                    min="0.50"
                    step="0.01"
                    value={amount / 100}
                    onChange={(e) => setAmount(Math.round(parseFloat(e.target.value) * 100))}
                    placeholder="0.00"
                    readOnly={hasLLCOrderData}
                    disabled={hasLLCOrderData}
                    style={hasLLCOrderData ? { backgroundColor: '#f5f5f5', cursor: 'not-allowed' } : {}}
                    required
                  />
                </div>
                {hasLLCOrderData && (
                  <small style={{ color: '#666', fontSize: '0.85rem' }}>
                    Amount automatically calculated from your LLC order
                  </small>
                )}
              </div>
              <div className={styles['form-group']}>
                <label htmlFor="description">Description (Optional)</label>
                <input
                  id="description"
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="What is this payment for?"
                />
              </div>
            </div>
          </div>

          <button
            onClick={handleCustomerDetailsSubmit}
            className={styles['continue-button']}
          >
            Continue to QR Payment
          </button>
        </div>
      );
    }

    return (
      <QRPayment
        amount={amount}
        description={description}
        customerName={customerName}
        customerEmail={customerEmail}
        onBack={() => setShowPaymentDetails(false)}
      />
    );
  }

  // Step 3: Regular card/digital wallet payment flow
  if (!showPaymentDetails) {
    // Show customer details form for card/digital wallet payments
    return (
      <div className={styles['customer-details-form']}>
        <div className={styles['form-header']}>
          <button 
            onClick={() => setSelectedPaymentMethod(null)} 
            className={styles['back-button']}
          >
            ← Back to Payment Methods
          </button>
          <h3>Payment Details</h3>
          <p className={styles['payment-method-selected']}>
            Selected: {selectedPaymentMethod === 'card' ? 'Credit/Debit Card' : 
                      selectedPaymentMethod === 'apple-pay' ? 'Apple Pay' : 'Google Pay'}
          </p>
        </div>

        {error && (
          <div className={styles['error-message']}>
            <span className={styles['error-icon']}>⚠️</span>
            {error}
          </div>
        )}

        <div className={styles['form-section']}>
          <h4>Customer Information</h4>
          <div className={styles['form-row']}>
            <div className={styles['form-group']}>
              <label htmlFor="customerName">Full Name *</label>
              <input
                id="customerName"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Enter your full name"
                required
              />
            </div>
            <div className={styles['form-group']}>
              <label htmlFor="customerEmail">Email Address *</label>
              <input
                id="customerEmail"
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
            </div>
          </div>
        </div>

        <div className={styles['form-section']}>
          <h4>Payment Details</h4>
          <div className={styles['form-row']}>
            <div className={styles['form-group']}>
              <label htmlFor="amount">Amount (USD) *</label>
              <div className={styles['amount-input']}>
                <span className={styles['currency-symbol']}>$</span>
                <input
                  id="amount"
                  type="number"
                  min="0.50"
                  step="0.01"
                  value={amount / 100}
                  onChange={(e) => setAmount(Math.round(parseFloat(e.target.value) * 100))}
                  placeholder="0.00"
                  readOnly={hasLLCOrderData}
                  disabled={hasLLCOrderData}
                  style={hasLLCOrderData ? { backgroundColor: '#f5f5f5', cursor: 'not-allowed' } : {}}
                  required
                />
              </div>
              {hasLLCOrderData && (
                <small style={{ color: '#666', fontSize: '0.85rem' }}>
                  Amount automatically calculated from your LLC order
                </small>
              )}
            </div>
            <div className={styles['form-group']}>
              <label htmlFor="description">Description (Optional)</label>
              <input
                id="description"
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What is this payment for?"
              />
            </div>
          </div>
        </div>

        <button
          onClick={handleCustomerDetailsSubmit}
          className={styles['continue-button']}
        >
          Continue to Payment
        </button>
      </div>
    );
  }

  // Step 4: Final payment form (Card payment)
  return (
    <form onSubmit={handleSubmit} className={styles['payment-form']}>
      <div className={styles['form-header']}>
        <button 
          onClick={() => setShowPaymentDetails(false)} 
          className={styles['back-button']}
        >
          ← Back to Details
        </button>
        <h3>Complete Payment</h3>
        <p className={styles['payment-method-selected']}>
          {selectedPaymentMethod === 'card' ? 'Credit/Debit Card Payment' : 
           selectedPaymentMethod === 'apple-pay' ? 'Apple Pay' : 'Google Pay'}
        </p>
      </div>

      {error && (
        <div className={styles['error-message']}>
          <span className={styles['error-icon']}>⚠️</span>
          {error}
        </div>
      )}

      <div className={styles['payment-summary']}>
        <div className={styles['summary-row']}>
          <span>Customer:</span>
          <span>{customerName} ({customerEmail})</span>
        </div>
        <div className={styles['summary-row']}>
          <span>Amount:</span>
          <span className={styles['amount-display']}>${(amount / 100).toFixed(2)} USD</span>
        </div>
        {description && (
          <div className={styles['summary-row']}>
            <span>Description:</span>
            <span>{description}</span>
          </div>
        )}
      </div>

      {selectedPaymentMethod === 'card' && (
        <div className={styles['form-section']}>
          <h4>Card Information</h4>
          <div className={styles['card-element-container']}>
            <CardElement
              options={{
                style: {
                  base: {
                    fontSize: '16px',
                    color: '#424770',
                    '::placeholder': {
                      color: '#aab7c4',
                    },
                    fontFamily: 'system-ui, -apple-system, sans-serif',
                  },
                  invalid: {
                    color: '#9e2146',
                  },
                },
                hidePostalCode: false,
              }}
            />
          </div>
        </div>
      )}

      {(selectedPaymentMethod === 'apple-pay' || selectedPaymentMethod === 'google-pay') && (
        <div className={styles['digital-wallet-info']}>
          <div className={styles['wallet-icon']}>
            {selectedPaymentMethod === 'apple-pay' ? '🍎' : '🅶'}
          </div>
          {!elementsClientSecret && initializingWalletPI && (
            <p>Preparing {selectedPaymentMethod === 'apple-pay' ? 'Apple Pay' : 'Google Pay'}...</p>
          )}
          {!initializingWalletPI && !elementsClientSecret && (
            <p>Unable to initialize wallet payment. {error ? '' : 'Please refresh and try again or use card.'}</p>
          )}
          {elementsClientSecret && (
            <>
              <p>Use the button below to pay with {selectedPaymentMethod === 'apple-pay' ? 'Apple Pay' : 'Google Pay'}.</p>
              {/* PaymentElement will render the appropriate wallet button if supported */}
              <div className={styles['wallet-element-wrapper']}>
                {/* Only render PaymentElement when Elements provider has clientSecret */}
                {elementsClientSecret && (
                  <PaymentElement options={{ layout: 'tabs' }} />
                )}
              </div>
            </>
          )}
        </div>
      )}

      <button
        type="submit"
        disabled={
          !stripe || 
          isLoading || 
          ((selectedPaymentMethod === 'apple-pay' || selectedPaymentMethod === 'google-pay') && !elementsClientSecret)
        }
        className={styles['pay-button']}
      >
        {isLoading ? (
          <>
            <span className={styles['loading-spinner']}></span>
            Processing...
          </>
        ) : (
          `Pay $${(amount / 100).toFixed(2)} with ${
            selectedPaymentMethod === 'card' ? 'Card' :
            selectedPaymentMethod === 'apple-pay' ? 'Apple Pay' : 'Google Pay'
          }`
        )}
      </button>

      <div className={styles['security-notice']}>
        <span className={styles['security-icon']}>🔒</span>
        Your payment information is encrypted and secure
      </div>
    </form>
  );
}

// Main payment form wrapper with Stripe Elements provider
export default function PaymentForm() {
  const [stripeError, setStripeError] = useState<string | null>(null);
  const [elementsClientSecret, setElementsClientSecret] = useState<string | null>(null);

  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY) {
      setStripeError('Stripe configuration is missing. Please check your environment variables.');
    }
  }, []);

  if (stripeError) {
    return (
      <div className={styles['stripe-error']}>
        <div className={styles['error-icon']}>⚠️</div>
        <h3>Configuration Error</h3>
        <p>{stripeError}</p>
      </div>
    );
  }

  const elementsOptions = elementsClientSecret
    ? { clientSecret: elementsClientSecret, appearance: { theme: 'night' as const, labels: 'floating' as const } }
    : undefined;

  return (
    <>
      {elementsClientSecret ? (
        <Elements stripe={stripePromise} options={elementsOptions}>
          <CheckoutForm
            elementsClientSecret={elementsClientSecret}
            setElementsClientSecret={setElementsClientSecret}
          />
        </Elements>
      ) : (
        <Elements stripe={stripePromise}>
          <CheckoutForm
            elementsClientSecret={elementsClientSecret}
            setElementsClientSecret={setElementsClientSecret}
          />
        </Elements>
      )}
    </>
  );
}
