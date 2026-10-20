"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { usePerfil } from "../../context/PerfilContext";
import { getRanking, listarTurmas } from "../../lib/api";
import "../dashboard/dashboard.css";
import "../info.css";

export default function RankingPage() {
  const router = useRouter();
  const { perfil, sair } = usePerfil();

  const [turmas, setTurmas] = useState([]);
  const [turmaFiltro, setTurmaFiltro] = useState("");
  const [ranking, setRanking] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    listarTurmas()
      .then((res) => setTurmas(Array.isArray(res) ? res : []))
      .catch(() => setTurmas([]));
  }, []);

  useEffect(() => {
    let ativo = true;
    async function carregarRanking() {
      setCarregando(true);
      try {
        const dados = await getRanking(turmaFiltro || undefined);
        if (ativo) {
          setRanking(Array.isArray(dados) ? dados : []);
        }
      } catch {
        if (ativo) setRanking([]);
      } finally {
        if (ativo) setCarregando(false);
      }
    }
    carregarRanking();
    return () => {
      ativo = false;
    };
  }, [turmaFiltro]);

  const mapaTurmas = Object.fromEntries(
    turmas.map((t) => [t.turmaId, t.nome]),
  );

  async function handleSair() {
    await sair();
    router.replace("/login");
  }

  const renderTabelaRanking = () => (
    <div className="info-ranking" style={{ maxWidth: "100%", marginTop: "16px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
          padding: "16px 20px",
          borderBottom: "1px solid rgba(202, 190, 255, 0.12)",
        }}
      >
        <span style={{ fontWeight: "bold", color: "#cabeff" }}>
          🏆 Classificação por XP ({ranking.length} heróis)
        </span>
        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          <label style={{ fontSize: "13px", color: "#c9c4d7" }}>Filtrar por Turma:</label>
          <select
            value={turmaFiltro}
            onChange={(e) => setTurmaFiltro(e.target.value)}
            style={{
              background: "#12131d",
              border: "1px solid #484554",
              color: "#fff",
              borderRadius: "10px",
              padding: "8px 12px",
              fontSize: "13px",
            }}
          >
            <option value="">Todas as Turmas do Reino</option>
            {turmas.map((t) => (
              <option key={t.turmaId} value={t.turmaId}>
                {t.nome}
              </option>
            ))}
          </select>
        </div>
      </div>

      {carregando ? (
        <div style={{ padding: "32px", textAlign: "center", color: "#c9c4d7" }}>
          Consultando o Hall dos Magos Arcanos...
        </div>
      ) : ranking.length === 0 ? (
        <div style={{ padding: "32px", textAlign: "center", color: "#c9c4d7" }}>
          Nenhum aluno encontrado para este filtro ainda.
        </div>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Posição</th>
              <th>Herói</th>
              <th>Turma</th>
              <th>Streak</th>
              <th>Nível</th>
              <th>XP Total</th>
            </tr>
          </thead>
          <tbody>
            {ranking.map((item, idx) => {
              const posicao = item.posicao || idx + 1;
              const ehUsuarioAtual = perfil?.uid === item.uid;
              const medalha =
                posicao === 1
                  ? "🥇"
                  : posicao === 2
                  ? "🥈"
                  : posicao === 3
                  ? "🥉"
                  : null;

              return (
                <tr
                  key={item.uid}
                  style={
                    ehUsuarioAtual
                      ? {
                          background: "rgba(93, 63, 211, 0.28)",
                          outline: "1px solid #cabeff",
                        }
                      : undefined
                  }
                >
                  <td>
                    {medalha && <span className="rank-medal">{medalha}</span>}{" "}
                    {posicao}º
                  </td>
                  <td className="rank-hero">
                    <span>{posicao === 1 ? "👑" : "🧙‍♂️"}</span> {item.nome}
                    {ehUsuarioAtual && (
                      <span
                        style={{
                          marginLeft: "8px",
                          fontSize: "11px",
                          background: "#ffdb3c",
                          color: "#12131d",
                          padding: "2px 8px",
                          borderRadius: "999px",
                          fontWeight: "bold",
                        }}
                      >
                        Você
                      </span>
                    )}
                  </td>
                  <td style={{ fontSize: "13px", color: "#c9c4d7" }}>
                    {item.turmaId ? mapaTurmas[item.turmaId] || "Vinculada" : "Sem turma"}
                  </td>
                  <td>🔥 {item.streak || 0}d</td>
                  <td>Nível {item.nivel || 1}</td>
                  <td className="rank-xp">{item.xpTotal || 0} XP</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );

  // Se o usuário estiver logado, exibe com a Sidebar completa do jogo
  if (perfil) {
    return (
      <main className="dashboard-page">
        <aside className="sidebar">
          <h1>Programmer&apos;s Quest</h1>

          <div className="perfil">
            <div className="avatar">🧙‍♂️</div>
            <div>
              <h2>Nível {perfil.nivel || 1}</h2>
              <p>
                {perfil.nome} · {perfil.xpTotal || 0} XP
              </p>
              <p>🔥 Streak: {perfil.streak || 0} dias</p>
            </div>
          </div>

          <button className="daily-btn" onClick={handleSair}>
            🚪 Sair
          </button>

          <nav>
            <Link href="/dashboard">🏠 Início</Link>
            <Link href="/trilhas">📚 Trilhas</Link>
            <Link href="/missoes">🗺️ Missões</Link>
            <Link href="/aprendizado">📖 Aprendizado</Link>
            <Link href="/inventario">🎒 Inventário</Link>
            <Link href="/ranking" className="active">
              🏆 Ranking
            </Link>
            <Link href="/configuracoes">⚙️ Configurações</Link>
          </nav>
        </aside>

        <section className="content">
          <header className="hero-status">
            <div>
              <h2>🏆 Hall dos Magos Arcanos</h2>
              <p>
                Compare sua evolução com os demais heróis da sua turma e de todo o Reino!
              </p>
            </div>
          </header>

          {renderTabelaRanking()}
        </section>
      </main>
    );
  }

  // Visão pública quando acessado deslogado pela Landing Page
  return (
    <div className="info-container">
      <header className="info-navbar">
        <div className="info-navbar-inner">
          <Link href="/" className="info-brand">
            <div className="info-brand-icon">✦</div>
            <span>Programmers Quest</span>
          </Link>
          <div className="info-navbar-actions">
            <Link href="/login" className="info-link">
              Login
            </Link>
            <Link href="/" className="info-btn-primary">
              Voltar ao Início
            </Link>
          </div>
        </div>
      </header>

      <main className="info-main">
        <div className="info-glow info-glow-purple"></div>
        <div className="info-glow info-glow-pink"></div>

        <div className="info-eyebrow">🏆 Rankings em Tempo Real</div>
        <h1 className="info-title">
          Hall dos <span className="info-gradient">Magos Arcanos</span>
        </h1>
        <p className="info-lead">
          Os aventureiros mais experientes do reino: complete missões, ganhe XP
          e escale o topo do ranking.
        </p>

        {renderTabelaRanking()}

        <div className="info-cta-group">
          <Link href="/login" className="info-btn-primary-lg">
            ⚡ Entrar para Competir
          </Link>
        </div>
      </main>

      <footer className="info-footer">
        <p>© 2026 PROGRAMMER&apos;S QUEST. TODOS OS DIREITOS RESERVADOS.</p>
      </footer>
    </div>
  );
}
