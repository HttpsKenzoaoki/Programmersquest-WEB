'use client';

import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { registrarConta } from '../../lib/auth';
import { formatarErroApi, listarTurmas } from '../../lib/api';
import { usePerfil } from '../../context/PerfilContext';
import './cadastro.css';

function CadastroForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { usuario, perfil, carregando: carregandoSessao, atualizarPerfilLocal } = usePerfil();

  const emailInicial = searchParams.get('email') || '';
  const modoCompletar = searchParams.get('completar') === '1';

  const [nome, setNome] = useState('');
  const [rm, setRm] = useState('');
  const [email, setEmail] = useState(
    () => emailInicial || (modoCompletar && usuario?.email ? usuario.email : ''),
  );
  const [turmaId, setTurmaId] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [turmas, setTurmas] = useState([]);
  const [carregandoTurmas, setCarregandoTurmas] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState('');

  useEffect(() => {
    if (!carregandoSessao && perfil) {
      router.replace('/dashboard');
    }
  }, [carregandoSessao, perfil, router]);

  useEffect(() => {
    async function carregarTurmas() {
      try {
        const lista = await listarTurmas();
        setTurmas(Array.isArray(lista) ? lista : []);
        if (Array.isArray(lista) && lista.length > 0) {
          setTurmaId(lista[0].turmaId);
        }
      } catch {
        setTurmas([]);
      } finally {
        setCarregandoTurmas(false);
      }
    }
    carregarTurmas();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro('');

    const nomeLimpo = nome.trim();
    const rmLimpo = rm.trim();
    const emailLimpo = email.trim();

    if (!nomeLimpo) {
      setErro('Informe seu nome completo.');
      return;
    }

    if (!/^\d{1,6}$/.test(rmLimpo)) {
      setErro('O RM deve conter apenas números (1 a 6 dígitos).');
      return;
    }

    const usarSessao = modoCompletar && !!usuario;
    if (!usarSessao) {
      if (senha.length < 6) {
        setErro('A senha deve ter pelo menos 6 caracteres.');
        return;
      }
      if (senha !== confirmarSenha) {
        setErro('As senhas informadas não coincidem.');
        return;
      }
    }

    setEnviando(true);
    try {
      const novoPerfil = await registrarConta({
        email: emailLimpo,
        senha,
        nome: nomeLimpo,
        rm: rmLimpo,
        role: 'aluno',
        turmaId: turmaId || undefined,
        usarSessaoAtual: usarSessao,
      });
      atualizarPerfilLocal(novoPerfil);
      router.push('/dashboard');
    } catch (err) {
      setErro(formatarErroApi(err));
    } finally {
      setEnviando(false);
    }
  };

  return (
    <main className="cadastro-page">
      <section className="cadastro-card">
        <h1>Crie sua Identidade de Herói</h1>
        <p>O primeiro passo de sua jornada épica.</p>

        {modoCompletar && (
          <div className="aviso-completar">
            ⚡ Sua conta já foi autenticada! Complete seus dados escolares para liberar seu Grimório.
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <label>Nome Completo</label>
          <input
            type="text"
            placeholder="Seu nome heroico"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
          />

          <label>RM (Registro de Matrícula — até 6 dígitos)</label>
          <input
            type="text"
            inputMode="numeric"
            maxLength={6}
            placeholder="Ex: 123456"
            value={rm}
            onChange={(e) => setRm(e.target.value.replace(/\D/g, '').slice(0, 6))}
            required
          />

          <label>Turma (Guilda)</label>
          <select
            value={turmaId}
            onChange={(e) => setTurmaId(e.target.value)}
            disabled={carregandoTurmas}
          >
            {carregandoTurmas ? (
              <option value="">Carregando turmas...</option>
            ) : turmas.length === 0 ? (
              <option value="">Sem turma vinculada</option>
            ) : (
              <>
                {turmas.map((t) => (
                  <option key={t.turmaId} value={t.turmaId}>
                    {t.nome || `${t.ano}º ${t.curso} - Turma ${t.letra}`}
                  </option>
                ))}
              </>
            )}
          </select>

          <label>E-mail Arcano</label>
          <input
            type="email"
            placeholder="pergaminho@etec.sp.gov.br"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={modoCompletar && !!usuario?.email}
            required
          />

          {!(modoCompletar && usuario) && (
            <>
              <label>Escolha sua Senha</label>
              <input
                type="password"
                placeholder="Mínimo de 6 caracteres"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                required
              />

              <label>Confirme sua Senha</label>
              <input
                type="password"
                placeholder="Repita sua senha"
                value={confirmarSenha}
                onChange={(e) => setConfirmarSenha(e.target.value)}
                required
              />
            </>
          )}

          {erro && <p className="erro-cadastro">{erro}</p>}

          <button type="submit" disabled={enviando}>
            {enviando ? 'Forjando Identidade...' : '⚔️ Iniciar Aventura'}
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

        <p className="login">
          Já possui um grimório? <Link href="/login">Retornar à Guilda</Link>
        </p>
      </section>
    </main>
  );
}

export default function Cadastro() {
  return (
    <Suspense
      fallback={
        <main className="cadastro-page">
          <section className="cadastro-card">
            <h1>Carregando Grimório...</h1>
          </section>
        </main>
      }
    >
      <CadastroForm />
    </Suspense>
  );
}