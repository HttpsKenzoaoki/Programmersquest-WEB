import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { auth } from './firebase';
import { loginApi } from './api';

const CHAVE_PERFIL = 'pq_user';

export function salvarPerfil(perfil) {
  if (typeof window !== 'undefined' && perfil) {
    localStorage.setItem(CHAVE_PERFIL, JSON.stringify(perfil));
  }
}

export function limparPerfil() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(CHAVE_PERFIL);
  }
}

export function getPerfilLocal() {
  if (typeof window === 'undefined') return null;
  try {
    return JSON.parse(localStorage.getItem(CHAVE_PERFIL) || 'null');
  } catch {
    return null;
  }
}

// Login: autentica no Firebase e valida/atualiza o perfil na API
export async function login(email, senha) {
  const credencial = await signInWithEmailAndPassword(auth, email, senha);
  const idToken = await credencial.user.getIdToken();
  const perfil = await loginApi(idToken);
  salvarPerfil(perfil);
  return perfil;
}

export async function cadastrar(email, senha) {
  const credencial = await createUserWithEmailAndPassword(auth, email, senha);
  return credencial.user;
}

export async function logout() {
  limparPerfil();
  await signOut(auth);
}

// Hook de sessão: retorna o usuário do Firebase e um flag "carregando"
export function useFirebaseUser() {
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUsuario(user);
      setCarregando(false);
    });
    return unsubscribe;
  }, []);

  return { usuario, carregando };
}

// Guard: redireciona para /login se não estiver autenticado
export function useAuthGuard() {
  const router = useRouter();
  const { usuario, carregando } = useFirebaseUser();

  useEffect(() => {
    if (!carregando && !usuario) {
      router.replace('/login');
    }
  }, [carregando, usuario, router]);

  return { usuario, carregando };
}
