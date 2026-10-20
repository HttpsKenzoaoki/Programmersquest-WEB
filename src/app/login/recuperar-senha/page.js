'use client';

import { useState } from 'react';
import Link from 'next/link';
import { recuperarSenha } from '../../../lib/auth';
import { formatarErroApi } from '../../../lib/api';
import '../login.css';

export default function RecuperarSenha() {
  const [email, setEmail] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro('');
    setSucesso('');
    setEnviando(true);
    try {
      await recuperarSenha(email.trim());
      setSucesso(
        'Um pergaminho de redefinição de senha foi enviado para o seu e-mail! Verifique sua caixa de entrada e spam.',
      );
    } catch (err) {
      setErro(formatarErroApi(err));
    } finally {
      setEnviando(false);
    }
  };

  return (
    <main className="login-page">
      <section className="login-card">
        <h1>Recuperar Grimório</h1>
        <p>Insira seu e-mail arcano para receber o link de restauração de senha.</p>

        <form onSubmit={handleSubmit}>
          <label>E-mail Arcano</label>
          <input
            type="email"
            placeholder="pergaminho@magia.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {erro && <p className="erro-login">{erro}</p>}

          {sucesso && (
            <p
              style={{
                color: '#6ee7b7',
                fontSize: '14px',
                textAlign: 'center',
                background: 'rgba(16, 185, 129, 0.12)',
                border: '1px solid rgba(16, 185, 129, 0.35)',
                borderRadius: '8px',
                padding: '10px',
              }}
            >
              ✅ {sucesso}
            </p>
          )}

          <button type="submit" disabled={enviando}>
            {enviando ? 'Enviando feitiço...' : '⚔️ Recuperar Senha'}
          </button>
        </form>

        <p className="login" style={{ marginTop: '20px' }}>
          Lembrou sua senha? <Link href="/login">Voltar para o Login</Link>
        </p>
      </section>
    </main>
  );
}