import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

// Check if Stripe is properly configured
if (!process.env.STRIPE_SECRET_KEY) {
  console.warn('Stripe webhook route: STRIPE_SECRET_KEY not configured');
}

const stripe = process.env.STRIPE_SECRET_KEY ? new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2025-08-27.basil',
}) : null;

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

export async function POST(request: NextRequest) {
  // Check if Stripe is configured
  if (!stripe || !webhookSecret) {
    console.error('Stripe webhook: Missing configuration');
    return NextResponse.json(
      { error: 'Stripe webhook not properly configured' },
      { status: 500 }
    );
  }

  const body = await request.text();
  const sig = request.headers.get('stripe-signature');

  if (!sig) {
    return NextResponse.json(
      { error: 'Missing stripe signature' },
      { status: 400 }
    );
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, sig, webhookSecret);
  } catch (err: any) {
    console.error('Webhook signature verification failed:', err.message);
    return NextResponse.json(
      { error: 'Webhook signature verification failed' },
      { status: 400 }
    );
  }

  // Handle the event
  switch (event.type) {
    case 'payment_intent.succeeded':
      const paymentIntent = event.data.object as Stripe.PaymentIntent;
      console.log('Payment succeeded:', paymentIntent.id);
      
      // Here you can:
      // - Send confirmation emails
      // - Update your database
      // - Trigger fulfillment
      // - Log the transaction
      
      await handleSuccessfulPayment(paymentIntent);
      break;

    case 'payment_intent.payment_failed':
      const failedPayment = event.data.object as Stripe.PaymentIntent;
      console.log('Payment failed:', failedPayment.id);
      
      await handleFailedPayment(failedPayment);
      break;

    case 'customer.created':
      const customer = event.data.object as Stripe.Customer;
      console.log('Customer created:', customer.id);
      break;

    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  return NextResponse.json({ received: true });
}

async function handleSuccessfulPayment(paymentIntent: Stripe.PaymentIntent) {
  try {
    // Log successful payment
    console.log('Processing successful payment:', {
      id: paymentIntent.id,
      amount: paymentIntent.amount,
      customer: paymentIntent.customer,
      description: paymentIntent.description,
      metadata: paymentIntent.metadata,
    });

    // Here you could:
    // 1. Send a confirmation email to the customer
    // 2. Update your database with the transaction
    // 3. Trigger any business logic (like sending digital products)
    // 4. Log to analytics

    // Example: You could integrate with your email service here
    // await sendConfirmationEmail(paymentIntent);
    
  } catch (error) {
    console.error('Error handling successful payment:', error);
  }
}

async function handleFailedPayment(paymentIntent: Stripe.PaymentIntent) {
  try {
    // Log failed payment
    console.log('Processing failed payment:', {
      id: paymentIntent.id,
      amount: paymentIntent.amount,
      customer: paymentIntent.customer,
      last_payment_error: paymentIntent.last_payment_error,
    });

    // Here you could:
    // 1. Send a notification about the failed payment
    // 2. Log the failure for analysis
    // 3. Trigger retry logic if appropriate

  } catch (error) {
    console.error('Error handling failed payment:', error);
  }
}
