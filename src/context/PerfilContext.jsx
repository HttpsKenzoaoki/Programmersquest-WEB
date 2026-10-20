"use client";

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { me } from '../lib/api';
import {
  getPerfilLocal,
  limparPerfil,
  logout as authLogout,
  salvarPerfil,
} from '../lib/auth';

const PerfilContext = createContext({
  usuario: null,
  perfil: null,
  carregando: true,
  refreshPerfil: async () => null,
  atualizarPerfilLocal: () => {},
  sair: async () => {},
});

export function PerfilProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [perfil, setPerfil] = useState(null);
  const [carregando, setCarregando] = useState(true);

  const refreshPerfil = useCallback(async () => {
    if (!auth.currentUser) {
      setPerfil(null);
      limparPerfil();
      return null;
    }
    try {
      const p = await me();
      setPerfil(p);
      salvarPerfil(p);
      return p;
    } catch {
      return null;
    }
  }, []);

  const atualizarPerfilLocal = useCallback((novoPerfil) => {
    setPerfil(novoPerfil);
    if (novoPerfil) {
      salvarPerfil(novoPerfil);
    } else {
      limparPerfil();
    }
  }, []);

  const sair = useCallback(async () => {
    setPerfil(null);
    setUsuario(null);
    await authLogout();
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUsuario(user);
      if (!user) {
        setPerfil(null);
        limparPerfil();
        setCarregando(false);
        return;
      }

      const cache = getPerfilLocal();
      if (cache && cache.uid === user.uid) {
        setPerfil(cache);
      }

      try {
        const p = await me();
        setPerfil(p);
        salvarPerfil(p);
      } catch {
        if (!cache || cache.uid !== user.uid) {
          setPerfil(null);
        }
      } finally {
        setCarregando(false);
      }
    });

    return unsubscribe;
  }, []);

  return (
    <PerfilContext.Provider
      value={{
        usuario,
        perfil,
        carregando,
        refreshPerfil,
        atualizarPerfilLocal,
        sair,
      }}
    >
      {children}
    </PerfilContext.Provider>
  );
}

export function usePerfil() {
  return useContext(PerfilContext);
}
