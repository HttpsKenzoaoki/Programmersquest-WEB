import { useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { auth } from './firebase';
import { loginApi, registerApi } from './api';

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
  const idToken = await credencial.user.getIdToken(true);
  const perfil = await loginApi(idToken);
  salvarPerfil(perfil);
  return perfil;
}

// Cadastro completo: cria usuário no Firebase (ou usa sessão atual), registra perfil na API e atualiza claims do token
export async function registrarConta({
  email,
  senha,
  nome,
  rm,
  role = 'aluno',
  turmaId,
  usarSessaoAtual = false,
}) {
  let user = auth.currentUser;
  if (!usarSessaoAtual || !user) {
    const credencial = await createUserWithEmailAndPassword(auth, email, senha);
    user = credencial.user;
  }

  const idToken = await user.getIdToken();
  const perfilCriado = await registerApi({
    idToken,
    nome,
    rm,
    role,
    turmaId: turmaId || undefined,
  });

  // Força renovação do token para carregar o custom claim "role" definido no backend
  const tokenComClaims = await user.getIdToken(true);
  let perfilFinal = perfilCriado;
  try {
    perfilFinal = await loginApi(tokenComClaims);
  } catch {
    // mantém perfilCriado caso o login imediato falhe
  }

  salvarPerfil(perfilFinal);
  return perfilFinal;
}

export async function cadastrar(email, senha) {
  const credencial = await createUserWithEmailAndPassword(auth, email, senha);
  return credencial.user;
}

// Envia e-mail de redefinição de senha pelo Firebase Auth
export async function recuperarSenha(email) {
  await sendPasswordResetEmail(auth, email);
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
