# VeBuild Payment Integration with Stripe

This document outlines the payment system integration using Stripe for collecting payments from clients.

## 🚀 Features

- **Secure Payment Processing**: Uses Stripe's industry-standard security
- **Customer Management**: Automatically creates and manages customer records
- **Real-time Validation**: Form validation and error handling
- **Responsive Design**: Works on all devices
- **Receipt Generation**: Automatic email receipts
- **Webhook Support**: Real-time payment status updates
- **Success/Error Handling**: Comprehensive user feedback

## 📋 Setup Instructions

### 1. Environment Variables

Create a `.env.local` file in your project root with the following variables:

```env
# Stripe Configuration
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_publishable_key_here
STRIPE_SECRET_KEY=sk_test_your_secret_key_here

# Optional: Stripe Webhook Secret (for production)
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here
```

### 2. Get Your Stripe Keys

1. **Sign up for Stripe**: Go to [stripe.com](https://stripe.com) and create an account
2. **Get Test Keys**: 
   - Navigate to Developers > API keys
   - Copy the "Publishable key" (starts with `pk_test_`)
   - Copy the "Secret key" (starts with `sk_test_`)
3. **For Production**: Use live keys (starts with `pk_live_` and `sk_live_`)

### 3. Set Up Webhooks (Optional but Recommended)

1. Go to Developers > Webhooks in your Stripe dashboard
2. Click "Add endpoint"
3. Set endpoint URL to: `https://yourdomain.com/api/stripe-webhook`
4. Select events to listen for:
   - `payment_intent.succeeded`
   - `payment_intent.payment_failed`
   - `customer.created`
5. Copy the webhook signing secret to your `.env.local`

## 🛠️ Installation

The required dependencies are already installed:

```bash
npm install stripe @stripe/stripe-js @stripe/react-stripe-js
```

## 📁 File Structure

```
app/
├── payment/
│   ├── page.tsx              # Main payment page
│   ├── PaymentForm.tsx       # Payment form component
│   └── success/
│       └── page.tsx          # Success page
└── api/
    ├── create-payment-intent/
    │   └── route.ts          # Payment intent API
    └── stripe-webhook/
        └── route.ts          # Webhook handler
```

## 💳 Payment Flow

1. **Customer visits** `/payment` page
2. **Fills out form** with payment details and customer info
3. **Form submission** creates a payment intent via API
4. **Stripe processes** the payment securely
5. **Success/Error** feedback displayed to user
6. **Webhook** (optional) handles post-payment actions
7. **Email receipt** sent automatically by Stripe

## 🔧 Customization

### Payment Amounts

Edit `PaymentForm.tsx` to modify:
- Default amount: Change `useState(100)` (amount in cents)
- Minimum amount: Change `min="0.50"` in the amount input
- Validation: Modify `amount < 50` check

### Styling

The payment form uses CSS-in-JS styling. Modify the `<style jsx>` blocks in:
- `app/payment/page.tsx` - Main page styles
- `app/payment/PaymentForm.tsx` - Form styles
- `app/payment/success/page.tsx` - Success page styles

### Customer Fields

Add/remove customer fields by modifying:
1. State variables in `PaymentForm.tsx`
2. Form inputs in the JSX
3. API payload in the form submission
4. Backend validation in `create-payment-intent/route.ts`

## 🔒 Security Features

- **PCI DSS Compliance**: Stripe handles sensitive card data
- **SSL Encryption**: All data transmitted securely
- **Webhook Verification**: Ensures webhooks are from Stripe
- **Input Validation**: Client and server-side validation
- **Error Handling**: Secure error messages without sensitive data

## 🧪 Testing

### Test Card Numbers

Use these test card numbers in development:

- **Visa**: 4242 4242 4242 4242
- **Visa (debit)**: 4000 0566 5566 5556
- **Mastercard**: 5555 5555 5555 4444
- **American Express**: 3782 8224 6310 005
- **Declined**: 4000 0000 0000 0002

**CVV**: Any 3-digit number  
**Expiry**: Any future date

### Testing Webhooks

1. Install Stripe CLI: `npm install -g stripe-cli`
2. Login: `stripe login`
3. Forward events: `stripe listen --forward-to localhost:3000/api/stripe-webhook`
4. Use the webhook secret from the CLI output

## 🚀 Production Deployment

1. **Update Environment Variables**:
   - Replace test keys with live keys
   - Set webhook endpoint URL
   
2. **Configure Webhooks**:
   - Update webhook URL in Stripe dashboard
   - Enable required events
   
3. **SSL Certificate**:
   - Ensure your domain has valid SSL
   - Webhooks require HTTPS

## 📊 Monitoring

### Stripe Dashboard
- View payments in real-time
- Monitor failed payments
- Download transaction reports
- Manage customers and refunds

### Webhook Logs
- Check webhook delivery status
- Debug failed webhook calls
- Monitor event processing

## 🛟 Troubleshooting


### Apple Pay Not Working? (Checklist & Fixes)

Apple Pay will only show and work if ALL of the following are true:

1. **Domain Verification**
   - You must add and verify your domain in the Stripe Dashboard: Settings → Payment Methods → Apple Pay → Add new domain.
   - Download the `apple-developer-merchantid-domain-association` file from Stripe and upload it to your site at:
     - `public/.well-known/apple-developer-merchantid-domain-association`
     - The file must be accessible at `https://yourdomain.com/.well-known/apple-developer-merchantid-domain-association`
   - After uploading, click "Verify" in Stripe Dashboard.

2. **HTTPS Required**
   - Apple Pay only works on secure (https://) domains.

3. **Supported Device & Browser**
   - Apple Pay only appears in Safari on iOS/macOS with a valid card in Wallet.
   - It will NOT show in Chrome, Firefox, or Edge—even on Mac/iPhone.

4. **Stripe Configuration**
   - Your PaymentIntent must use `automatic_payment_methods: { enabled: true }` (already set in your backend).
   - No need to pass `payment_method_types: ['apple_pay']` (Stripe handles this automatically).

5. **Test with a Real Card in Wallet**
   - On iPhone/iPad: Add a test card to Apple Wallet (see Stripe docs for test cards).
   - On Mac: Use Safari and ensure your iCloud account has a card in Wallet.

6. **No Ad Blockers or Content Blockers**
   - Some browser extensions can block Apple Pay JS APIs.

#### Debugging Steps

- If Apple Pay does not appear:
  - Check the browser/device (must be Safari on Apple hardware).
  - Visit `https://yourdomain.com/.well-known/apple-developer-merchantid-domain-association` in your browser. You should see the file contents (not a 404 or error).
  - In Stripe Dashboard, confirm your domain is listed as "Verified" under Apple Pay settings.
  - Open browser dev tools → Console. Look for errors related to Apple Pay or PaymentRequest.
  - Try a different network (some corporate firewalls block Apple Pay APIs).

- If you see a generic error or "Something went wrong":
  - Double-check the above steps.
  - Make sure your backend is not passing `payment_method_types: ['apple_pay']` (should use automatic payment methods).
  - Ensure your Stripe keys are correct and not in test mode for production.

- **"IntegrationError: In order to create a payment element, you must pass a clientSecret"**:
  - This happens when PaymentElement renders before the PaymentIntent is created.
  - Fix: Ensure the Elements provider receives the `clientSecret` before rendering PaymentElement.
  - The payment flow should: Customer Details → Create PaymentIntent → Show PaymentElement.
  - Check that the `useEffect` for wallet payments is properly creating the clientSecret before proceeding.

---

### Common Issues

1. **"Stripe has not loaded yet"**
   - Check publishable key in `.env.local`
   - Verify key starts with `pk_test_` or `pk_live_`

2. **"Network error"**
   - Check internet connection
   - Verify API endpoint is accessible
   - Check server logs for API errors

3. **"Configuration Error"**
   - Ensure `.env.local` file exists
   - Verify environment variables are set
   - Restart development server after adding env vars

4. **Webhook not receiving events**
   - Check webhook URL is correct
   - Verify SSL certificate is valid
   - Check webhook secret matches

### Debug Mode

Add console logs in:
- `PaymentForm.tsx` - Client-side debugging
- `create-payment-intent/route.ts` - Server-side debugging
- `stripe-webhook/route.ts` - Webhook debugging

## 📞 Support

For issues with:
- **Stripe Integration**: Check [Stripe Documentation](https://stripe.com/docs)
- **Payment Processing**: Contact Stripe Support
- **VeBuild Platform**: Contact our development team

## 🔄 Updates

This payment system is built with the latest Stripe API version. Regular updates ensure:
- Security patches
- New features
- API compatibility
- Performance improvements

---

**Last Updated**: January 2025  
**Stripe API Version**: 2025-06-30.basil  
**Compatible with**: Next.js 14+, React 18+
