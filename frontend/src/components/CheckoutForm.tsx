'use client';
import { useEffect, useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import {
  Elements,
  PaymentElement,
  useElements,
  useStripe,
} from '@stripe/react-stripe-js';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

function PaymentForm() {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);
    setError(null);

    const { error: confirmError } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/success`,
      },
    });

    // Only reached if confirmPayment fails immediately (e.g. card declined before redirect)
    if (confirmError) {
      setError(confirmError.message ?? 'An unexpected error occurred.');
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <PaymentElement />
      {error && (
        <p style={{ color: '#df1b41', marginTop: '12px', fontSize: '14px' }}>{error}</p>
      )}
      <button
        type="submit"
        disabled={!stripe || loading}
        style={{
          marginTop: '20px',
          width: '100%',
          padding: '12px',
          background: loading ? '#a8a4ff' : '#635bff',
          color: '#fff',
          border: 'none',
          borderRadius: '4px',
          fontSize: '16px',
          cursor: loading ? 'not-allowed' : 'pointer',
        }}
      >
        {loading ? 'Processing...' : 'Pay $29.99'}
      </button>
    </form>
  );
}

interface CheckoutFormProps {
  amount: number;
  currency: string;
}

export default function CheckoutForm({ amount, currency }: CheckoutFormProps) {
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [fetchError, setFetchError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/payments/create-intent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount, currency }),
    })
      .then((res) => res.json())
      .then((data) => setClientSecret(data.clientSecret))
      .catch(() => setFetchError('Failed to initialize payment. Please refresh and try again.'));
  }, [amount, currency]);

  if (fetchError) {
    return <p style={{ color: '#df1b41' }}>{fetchError}</p>;
  }

  if (!clientSecret) {
    return <p style={{ color: '#666' }}>Loading payment form...</p>;
  }

  return (
    <Elements stripe={stripePromise} options={{ clientSecret }}>
      <PaymentForm />
    </Elements>
  );
}
