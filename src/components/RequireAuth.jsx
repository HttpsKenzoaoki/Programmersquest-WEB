'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { me } from '../lib/api';

export default function RequireAuth({ children }) {
  const router = useRouter();
  const [perfil, setPerfil] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.replace('/login');
        return;
      }
      try {
        const p = await me();
        setPerfil(p);
      } catch {
        router.replace('/login');
        return;
      }
      setCarregando(false);
    });
    return unsubscribe;
  }, [router]);

  if (carregando) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0c0d18', color: '#cabeff' }}>
        Carregando...
      </div>
    );
  }

  return children(perfil);
}
