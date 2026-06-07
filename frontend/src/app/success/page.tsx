'use client';
import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function SuccessContent() {
  const router = useRouter();
  const params = useSearchParams();
  const paymentIntentId = params.get('payment_intent');
  const redirectStatus = params.get('redirect_status');

  useEffect(() => {
    if (redirectStatus && redirectStatus !== 'succeeded') {
      router.replace('/cancel');
    }
  }, [redirectStatus, router]);

  if (redirectStatus && redirectStatus !== 'succeeded') {
    return <p>Redirecting...</p>;
  }

  return (
    <main style={{ maxWidth: '480px', margin: '60px auto', padding: '0 20px', textAlign: 'center' }}>
      <div style={{ fontSize: '48px', marginBottom: '16px' }}>✓</div>
      <h1>Payment successful!</h1>
      <p style={{ color: '#666' }}>
        Thank you for your purchase. A receipt will be sent to your email.
      </p>
      {paymentIntentId && (
        <p style={{ fontSize: '12px', color: '#999', marginTop: '8px' }}>
          Reference: {paymentIntentId}
        </p>
      )}
      <a
        href="/checkout"
        style={{
          display: 'inline-block',
          marginTop: '24px',
          padding: '10px 20px',
          background: '#635bff',
          color: '#fff',
          borderRadius: '4px',
          textDecoration: 'none',
        }}
      >
        Make another payment
      </a>
    </main>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<p style={{ textAlign: 'center', marginTop: '60px' }}>Loading...</p>}>
      <SuccessContent />
    </Suspense>
  );
}
