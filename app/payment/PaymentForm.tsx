'use client';

import React, { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';

// Initialize Stripe
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

// Payment form component
function CheckoutForm() {
  const stripe = useStripe();
  const elements = useElements();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [amount, setAmount] = useState(100); // Default amount in cents ($1.00)
  const [description, setDescription] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerName, setCustomerName] = useState('');

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);

    if (!stripe || !elements) {
      setError('Stripe has not loaded yet. Please try again.');
      return;
    }

    const cardElement = elements.getElement(CardElement);
    if (!cardElement) {
      setError('Card element not found.');
      return;
    }

    if (!customerEmail || !customerName || amount < 50) {
      setError('Please fill in all required fields and ensure minimum amount is $0.50');
      return;
    }

    setIsLoading(true);

    try {
      // Create payment intent
      const response = await fetch('/api/create-payment-intent', {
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

      const { clientSecret, error: backendError } = await response.json();

      if (backendError) {
        setError(backendError);
        setIsLoading(false);
        return;
      }

      // Confirm payment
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
    } catch (err) {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <div className="success-message">
        <div className="success-icon">✅</div>
        <h3>Payment Successful!</h3>
        <p>Thank you for your payment. You will receive a confirmation email shortly.</p>
        <button 
          onClick={() => {
            setSuccess(false);
            setAmount(100);
            setDescription('');
            setCustomerEmail('');
            setCustomerName('');
          }}
          className="new-payment-btn"
        >
          Make Another Payment
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="payment-form">
      <div className="form-header">
        <h3>Payment Information</h3>
      </div>

      {error && (
        <div className="error-message">
          <span className="error-icon">⚠️</span>
          {error}
        </div>
      )}

      <div className="form-section">
        <h4>Customer Details</h4>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="customerName">Full Name *</label>
            <input
              id="customerName"
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Enter your full name"
              required
              disabled={isLoading}
            />
          </div>
          <div className="form-group">
            <label htmlFor="customerEmail">Email Address *</label>
            <input
              id="customerEmail"
              type="email"
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              placeholder="Enter your email"
              required
              disabled={isLoading}
            />
          </div>
        </div>
      </div>

      <div className="form-section">
        <h4>Payment Details</h4>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="amount">Amount (USD) *</label>
            <div className="amount-input">
              <span className="currency-symbol">$</span>
              <input
                id="amount"
                type="number"
                min="0.50"
                step="0.01"
                value={amount / 100}
                onChange={(e) => setAmount(Math.round(parseFloat(e.target.value) * 100))}
                placeholder="0.00"
                required
                disabled={isLoading}
              />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="description">Description (Optional)</label>
            <input
              id="description"
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What is this payment for?"
              disabled={isLoading}
            />
          </div>
        </div>
      </div>

      <div className="form-section">
        <h4>Card Information</h4>
        <div className="card-element-container">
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

      <div className="payment-summary">
        <div className="summary-row">
          <span>Amount:</span>
          <span className="amount-display">${(amount / 100).toFixed(2)} USD</span>
        </div>
        {description && (
          <div className="summary-row">
            <span>Description:</span>
            <span>{description}</span>
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={!stripe || isLoading}
        className="pay-button"
      >
        {isLoading ? (
          <>
            <span className="loading-spinner"></span>
            Processing...
          </>
        ) : (
          `Pay $${(amount / 100).toFixed(2)}`
        )}
      </button>

      <div className="security-notice">
        <span className="security-icon">🔒</span>
        Your payment information is encrypted and secure
      </div>

      <style jsx>{`
        .payment-form {
          max-width: 100%;
        }

        .form-header {
          margin-bottom: 30px;
        }

        .form-header h3 {
          font-size: 1.8rem;
          font-weight: 600;
          color: #333;
        }

        .form-section {
          margin-bottom: 30px;
        }

        .form-section h4 {
          font-size: 1.2rem;
          font-weight: 600;
          color: #555;
          margin-bottom: 15px;
          padding-bottom: 8px;
          border-bottom: 2px solid #f0f0f0;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
        }

        .form-group label {
          font-weight: 500;
          color: #333;
          margin-bottom: 8px;
          font-size: 0.95rem;
        }

        .form-group input {
          padding: 12px 16px;
          border: 2px solid #e1e5e9;
          border-radius: 8px;
          font-size: 1rem;
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }

        .form-group input:focus {
          outline: none;
          border-color: #667eea;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }

        .form-group input:disabled {
          background-color: #f5f5f5;
          cursor: not-allowed;
        }

        .amount-input {
          position: relative;
          display: flex;
          align-items: center;
        }

        .currency-symbol {
          position: absolute;
          left: 16px;
          color: #666;
          font-weight: 500;
          z-index: 1;
        }

        .amount-input input {
          padding-left: 40px;
        }

        .card-element-container {
          padding: 16px;
          border: 2px solid #e1e5e9;
          border-radius: 8px;
          background: white;
          transition: border-color 0.3s ease;
        }

        .card-element-container:focus-within {
          border-color: #667eea;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }

        .payment-summary {
          background: #f8f9fa;
          padding: 20px;
          border-radius: 8px;
          margin: 20px 0;
        }

        .summary-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 8px;
          font-size: 1rem;
        }

        .summary-row:last-child {
          margin-bottom: 0;
        }

        .amount-display {
          font-weight: 600;
          color: #667eea;
          font-size: 1.1rem;
        }

        .pay-button {
          width: 100%;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          padding: 16px 24px;
          border-radius: 8px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.2s ease, box-shadow 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }

        .pay-button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
        }

        .pay-button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none;
        }

        .loading-spinner {
          width: 20px;
          height: 20px;
          border: 2px solid transparent;
          border-top: 2px solid white;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .security-notice {
          text-align: center;
          margin-top: 20px;
          color: #666;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }

        .error-message {
          background: #fee;
          color: #c53030;
          padding: 12px 16px;
          border-radius: 8px;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          gap: 8px;
          border-left: 4px solid #c53030;
        }

        .success-message {
          text-align: center;
          padding: 40px 20px;
        }

        .success-icon {
          font-size: 4rem;
          margin-bottom: 20px;
        }

        .success-message h3 {
          color: #38a169;
          font-size: 1.8rem;
          margin-bottom: 12px;
        }

        .success-message p {
          color: #666;
          font-size: 1.1rem;
          margin-bottom: 30px;
        }

        .new-payment-btn {
          background: #667eea;
          color: white;
          border: none;
          padding: 12px 24px;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 500;
          cursor: pointer;
          transition: background 0.3s ease;
        }

        .new-payment-btn:hover {
          background: #5a6fd8;
        }

        @media (max-width: 768px) {
          .form-row {
            grid-template-columns: 1fr;
            gap: 15px;
          }
        }
      `}</style>
    </form>
  );
}

// Main payment form wrapper with Stripe Elements provider
export default function PaymentForm() {
  const [stripeError, setStripeError] = useState<string | null>(null);

  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY) {
      setStripeError('Stripe configuration is missing. Please check your environment variables.');
    }
  }, []);

  if (stripeError) {
    return (
      <div className="stripe-error">
        <div className="error-icon">⚠️</div>
        <h3>Configuration Error</h3>
        <p>{stripeError}</p>
      </div>
    );
  }

  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm />
      
      <style jsx>{`
        .stripe-error {
          text-align: center;
          padding: 40px 20px;
          color: #c53030;
        }

        .error-icon {
          font-size: 3rem;
          margin-bottom: 20px;
        }

        .stripe-error h3 {
          font-size: 1.5rem;
          margin-bottom: 12px;
        }

        .stripe-error p {
          font-size: 1rem;
          opacity: 0.8;
        }
      `}</style>
    </Elements>
  );
}
