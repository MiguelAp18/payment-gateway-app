import CheckoutForm from '@/components/CheckoutForm';

export default function CheckoutPage() {
  return (
    <main style={{ maxWidth: '480px', margin: '60px auto', padding: '0 20px' }}>
      <h1 style={{ marginBottom: '8px' }}>Complete your purchase</h1>
      <p style={{ color: '#666', marginBottom: '24px' }}>Amount: $29.99</p>
      <CheckoutForm amount={2999} currency="usd" />
    </main>
  );
}
