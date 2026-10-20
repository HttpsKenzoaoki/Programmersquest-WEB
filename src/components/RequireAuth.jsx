'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { usePerfil } from '../context/PerfilContext';

export default function RequireAuth({ children }) {
  const router = useRouter();
  const { usuario, perfil, carregando, refreshPerfil, sair } = usePerfil();

  useEffect(() => {
    if (carregando) return;
    if (!usuario) {
      router.replace('/login');
      return;
    }
    if (!perfil) {
      refreshPerfil().then((p) => {
        if (!p) {
          const email = usuario.email ? `?email=${encodeURIComponent(usuario.email)}&completar=1` : '';
          router.replace(`/cadastro${email}`);
        }
      });
    }
  }, [carregando, usuario, perfil, refreshPerfil, router]);

  if (carregando || !perfil) {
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
        <span>Consultando o Grimório...</span>
      </div>
    );
  }

  return typeof children === 'function'
    ? children(perfil, { refreshPerfil, sair })
    : children;
}
