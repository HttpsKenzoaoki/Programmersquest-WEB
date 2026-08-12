'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { login } from '../../lib/auth';
import "./login.css";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro('');
    setCarregando(true);
    try {
      await login(email, senha);
      router.push('/dashboard');
    } catch (err) {
      setErro(err?.message || 'Falha no login. Verifique suas credenciais.');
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
          Esqueceu sua senha? <a href="/login/recuperar-senha">Retornar ao Grimório</a>
        </p>

        <p className="login">
          Não possui um grimório? <a href="/cadastro">Retornar ao Cadastro</a>
        </p>
      </section>
    </main>
  );
}
