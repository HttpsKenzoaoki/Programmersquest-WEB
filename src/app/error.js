'use client';

export default function Error({ error, reset }) {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#0c0d18',
        color: '#f3e8ff',
        padding: '24px',
        textAlign: 'center',
        fontFamily: 'sans-serif',
      }}
    >
      <span style={{ fontSize: '3rem' }}>🐉</span>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#cabeff' }}>
        Um feitiço inesperado interrompeu sua jornada!
      </h2>
      <p style={{ maxWidth: '480px', color: '#94a3b8', fontSize: '0.9rem' }}>
        {error?.message || 'Ocorreu uma falha ao carregar esta página.'}
      </p>
      <div style={{ display: 'flex', gap: '12px' }}>
        <button
          onClick={() => reset()}
          style={{
            background: '#7c3aed',
            color: '#fff',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '10px',
            fontWeight: 'bold',
            cursor: 'pointer',
          }}
        >
          🔄 Tentar Novamente
        </button>
        <a
          href="/dashboard"
          style={{
            background: 'rgba(255,255,255,0.08)',
            color: '#e2e8f0',
            textDecoration: 'none',
            padding: '10px 20px',
            borderRadius: '10px',
            fontWeight: 'bold',
          }}
        >
          🏠 Voltar ao Dashboard
        </a>
      </div>
    </div>
  );
}
