'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { login } from '../../lib/auth';
import { formatarErroApi } from '../../lib/api';
import { usePerfil } from '../../context/PerfilContext';
import './login.css';

export default function Login() {
  const router = useRouter();
  const { perfil, carregando: carregandoSessao, atualizarPerfilLocal } = usePerfil();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  useEffect(() => {
    if (!carregandoSessao && perfil) {
      router.replace('/dashboard');
    }
  }, [carregandoSessao, perfil, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro('');
    setCarregando(true);
    try {
      const p = await login(email, senha);
      atualizarPerfilLocal(p);
      router.push('/dashboard');
    } catch (err) {
      if (err?.status === 404) {
        router.push(
          `/cadastro?email=${encodeURIComponent(email)}&completar=1`,
        );
        return;
      }
      setErro(formatarErroApi(err));
    } finally {
      setCarregando(false);
    }
  };

  return (
    <main className="login-page">
      <section className="login-card">
        <h1>Acesse seu Grimório</h1>
        <p>O caminho para sua jornada épica começa aqui.</p>

        <form onSubmit={handleSubmit}>
          <label>E-mail</label>
          <input
            type="email"
            placeholder="pergaminho@magia.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Senha</label>
          <input
            type="password"
            placeholder="••••••••"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
          />

          {erro && <p className="erro-login">{erro}</p>}

          <button type="submit" disabled={carregando}>
            {carregando ? 'Entrando...' : '⚔️ Iniciar Aventura'}
          </button>
        </form>

        <div className="social">
          <p>Ou forje alianças mágicas:</p>
          <div>
            <button type="button" disabled title="Em breve">
              Google
            </button>
            <button type="button" disabled title="Em breve">
              GitHub
            </button>
          </div>
        </div>

        <p className="recuperalogin">
          Esqueceu sua senha?{' '}
          <Link href="/login/recuperar-senha">Retornar ao Grimório</Link>
        </p>

        <p className="login">
          Não possui um grimório?{' '}
          <Link href="/cadastro">Criar Identidade de Herói</Link>
        </p>
      </section>
    </main>
  );
}
