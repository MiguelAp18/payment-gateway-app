export default function CancelPage() {
  return (
    <main style={{ maxWidth: '480px', margin: '60px auto', padding: '0 20px', textAlign: 'center' }}>
      <div style={{ fontSize: '48px', marginBottom: '16px' }}>✕</div>
      <h1>Payment failed</h1>
      <p style={{ color: '#666' }}>
        Something went wrong with your payment. Please check your card details and try again.
      </p>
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
        Try again
      </a>
    </main>
  );
}
