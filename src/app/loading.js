export default function Loading() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#0c0d18',
        color: '#cabeff',
        fontFamily: 'sans-serif',
      }}
    >
      <span style={{ fontSize: '2.5rem' }}>🧙‍♂️</span>
      <p style={{ fontSize: '0.95rem', opacity: 0.85 }}>
        Carregando o Reino da Programação...
      </p>
    </div>
  );
}
