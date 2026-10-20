"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import RequireAuth from "../../components/RequireAuth";
import { listarProgresso, listarTarefas } from "../../lib/api";
import "./missoes.css";

const FASES_BASE_TRILHA = [
  {
    id: "primeiro-codigo",
    titulo: "Lógica Básica",
    subtitulo: "Primeiro Código",
    icone: "💡",
    cor: "#FFD700",
    x: 400,
    y: 105,
  },
  {
    id: "variaveis",
    titulo: "Variáveis",
    subtitulo: "Guardar Valores",
    icone: "📦",
    cor: "#4CAF50",
    x: 165,
    y: 245,
  },
  {
    id: "loops",
    titulo: "Loops",
    subtitulo: "Repetições",
    icone: "🔄",
    cor: "#5d3fd3",
    x: 635,
    y: 385,
  },
  {
    id: "condicionais",
    titulo: "Condicionais",
    subtitulo: "If e Else",
    icone: "🔀",
    cor: "#00bcd4",
    x: 165,
    y: 525,
  },
  {
    id: "funcoes",
    titulo: "Funções",
    subtitulo: "Blocos Reutilizáveis",
    icone: "🧩",
    cor: "#a855f7",
    x: 635,
    y: 655,
  },
  {
    id: "desafio-final",
    titulo: "Desafio Final",
    subtitulo: "Boss da Jornada",
    icone: "👑",
    cor: "#FF4444",
    boss: true,
    x: 400,
    y: 755,
  },
];

function MissoesContent({ perfil, sair }) {
  const router = useRouter();
  const [trilhaSelecionada, setTrilhaSelecionada] = useState("javascript");
  const [progressoApi, setProgressoApi] = useState([]);
  const [tarefasTurma, setTarefasTurma] = useState([]);
  const [avisoFase, setAvisoFase] = useState("");

  useEffect(() => {
    let ativo = true;
    async function carregar() {
      try {
        const [prog, tarefas] = await Promise.all([
          listarProgresso(perfil.uid).catch(() => []),
          perfil.turmaId
            ? listarTarefas(perfil.turmaId).catch(() => [])
            : Promise.resolve([]),
        ]);
        if (!ativo) return;
        setProgressoApi(Array.isArray(prog) ? prog : []);
        setTarefasTurma(Array.isArray(tarefas) ? tarefas : []);
      } catch {
        // mantém estado atual
      }
    }
    carregar();
    return () => {
      ativo = false;
    };
  }, [perfil.uid, perfil.turmaId]);

  const fases = useMemo(() => {
    if (trilhaSelecionada === "turma" && tarefasTurma.length > 0) {
      const progMap = Object.fromEntries(
        progressoApi.map((p) => [p.tarefaId, p])
      );
      let encontrouAtual = false;
      return tarefasTurma.slice(0, 6).map((t, idx) => {
        const base = FASES_BASE_TRILHA[idx] || {
          x: 400,
          y: 105 + idx * 130,
          cor: "#5d3fd3",
        };
        const p = progMap[t.tarefaId];
        let status = "bloqueada";
        if (p?.status === "concluida") {
          status = "concluida";
        } else if (!encontrouAtual && p?.status !== "bloqueada") {
          status = "atual";
          encontrouAtual = true;
        }
        return {
          id: t.tarefaId,
          titulo: t.titulo,
          subtitulo: `${t.linguagem.toUpperCase()} · +${t.xpRecompensa} XP`,
          icone: idx === tarefasTurma.length - 1 ? "👑" : "📜",
          status,
          rota: `/trilhas/tarefa/${t.tarefaId}`,
          cor: status === "bloqueada" ? "#666" : base.cor,
          boss: idx === tarefasTurma.length - 1 && tarefasTurma.length > 1,
          x: base.x,
          y: base.y,
        };
      });
    }

    const cursoId = trilhaSelecionada === "c" ? "c" : "javascript";
    let progressoLocal = {};
    if (typeof window !== "undefined") {
      try {
        progressoLocal = JSON.parse(
          localStorage.getItem(`pq_progresso_curso_${cursoId}`) || "{}"
        );
      } catch {
        progressoLocal = {};
      }
    }

    const concluidosSet = new Set();
    progressoApi.forEach((p) => {
      const prefix = `trilha_${cursoId}_`;
      if (p.tarefaId?.startsWith(prefix) && p.status === "concluida") {
        concluidosSet.add(p.tarefaId.slice(prefix.length));
      }
    });
    Object.keys(progressoLocal).forEach((modId) => {
      if (progressoLocal[modId]?.desafioConcluido) {
        concluidosSet.add(modId);
      }
    });

    let encontrouAtual = false;
    return FASES_BASE_TRILHA.map((base) => {
      const concluida = concluidosSet.has(base.id);
      let status = "bloqueada";
      if (concluida) {
        status = "concluida";
      } else if (!encontrouAtual) {
        status = "atual";
        encontrouAtual = true;
      }

      return {
        ...base,
        status,
        cor: status === "bloqueada" ? "#666" : base.cor,
        rota: `/trilhas/${cursoId}?modulo=${base.id}&aba=aula`,
      };
    });
  }, [trilhaSelecionada, progressoApi, tarefasTurma]);

  const concluidasCount = fases.filter((f) => f.status === "concluida").length;
  const percentual =
    fases.length > 0 ? Math.round((concluidasCount / fases.length) * 100) : 0;

  const MAP_W = 800;
  const MAP_H = 860;

  const linhas = [];
  for (let i = 0; i < fases.length - 1; i++) {
    const a = fases[i];
    const b = fases[i + 1];
    const cx = (a.x + b.x) / 2;
    const cy = (a.y + b.y) / 2 + 55;
    linhas.push({
      d: `M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`,
      bloqueada: b.status === "bloqueada",
      cor: b.status === "bloqueada" ? "#444" : a.cor,
    });
  }

  const handleFaseClick = (fase) => {
    if (fase.status === "bloqueada") {
      setAvisoFase(
        `🔒 A fase "${fase.titulo}" ainda está bloqueada! Complete a fase em andamento para desbloqueá-la.`
      );
      return;
    }
    setAvisoFase("");
    router.push(fase.rota);
  };

  async function handleSair() {
    await sair();
    router.replace("/login");
  }

  return (
    <main className="missoes-page">
      <aside className="sidebar">
        <h1>🧙 Programmer&apos;s Quest</h1>

        <div className="perfil">
          <div className="avatar">🧙‍♂️</div>
          <div>
            <h2>Level {perfil.nivel || 1}</h2>
            <p>
              ⚡ {perfil.xpTotal || 0} XP · 🔥 {perfil.streak || 0}d
            </p>
          </div>
        </div>

        <nav>
          <Link href="/dashboard">🏠 Início</Link>
          <Link href="/trilhas">📚 Trilhas</Link>
          <Link href="/missoes" className="active">
            🗺️ Missões
          </Link>
          <Link href="/aprendizado">📖 Aprendizado</Link>
          <Link href="/inventario">🎒 Inventário</Link>
          <Link href="/ranking">🏆 Ranking</Link>
          <Link href="/configuracoes">⚙️ Configurações</Link>
          <button type="button" onClick={handleSair} className="nav-sair">
            🚪 Sair
          </button>
        </nav>
      </aside>

      <section className="content">
        <header className="map-header">
          <div className="map-header-top">
            <div>
              <h1>🗺️ Reino da Programação</h1>
              <p>
                ⚔️ Complete as fases para desbloquear novos conteúdos e evoluir no jogo!
              </p>
            </div>

            <div className="trilha-tabs">
              <button
                type="button"
                className={`trilha-tab ${
                  trilhaSelecionada === "javascript" ? "ativa" : ""
                }`}
                onClick={() => {
                  setTrilhaSelecionada("javascript");
                  setAvisoFase("");
                }}
              >
                ⚡ JavaScript
              </button>
              <button
                type="button"
                className={`trilha-tab ${
                  trilhaSelecionada === "c" ? "ativa" : ""
                }`}
                onClick={() => {
                  setTrilhaSelecionada("c");
                  setAvisoFase("");
                }}
              >
                ⚙️ Linguagem C
              </button>
              {tarefasTurma.length > 0 && (
                <button
                  type="button"
                  className={`trilha-tab ${
                    trilhaSelecionada === "turma" ? "ativa" : ""
                  }`}
                  onClick={() => {
                    setTrilhaSelecionada("turma");
                    setAvisoFase("");
                  }}
                >
                  📜 Turma ({tarefasTurma.length})
                </button>
              )}
            </div>
          </div>

          <div className="progress-area">
            <span>
              📊 {concluidasCount}/{fases.length} missões concluídas ({percentual}%)
            </span>
            <div className="progress-bar">
              <div style={{ width: `${percentual}%` }}></div>
            </div>
          </div>

          {avisoFase && (
            <div className="aviso-fase-banner">
              <span>{avisoFase}</span>
              <button type="button" onClick={() => setAvisoFase("")}>
                ✕
              </button>
            </div>
          )}
        </header>

        <section className="mapa-container">
          <div className="mapa">
            {/* SVG para as linhas de conexão */}
            <svg
              className="linhas-svg"
              viewBox={`0 0 ${MAP_W} ${MAP_H}`}
              preserveAspectRatio="none"
            >
              {linhas.map((linha, i) => (
                <path
                  key={i}
                  d={linha.d}
                  className={`linha-caminho ${
                    linha.bloqueada ? "bloqueada" : ""
                  }`}
                  stroke={linha.cor}
                  strokeWidth="4"
                  fill="none"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </svg>

            {/* Fases */}
            {fases.map((fase) => (
              <div
                key={fase.id}
                className={`fase ${fase.status} ${fase.boss ? "boss" : ""}`}
                style={{
                  position: "absolute",
                  left: `${(fase.x / MAP_W) * 100}%`,
                  top: `${(fase.y / MAP_H) * 100}%`,
                }}
              >
                <div
                  className={`fase-card ${fase.status}`}
                  onClick={() => handleFaseClick(fase)}
                  style={{
                    cursor:
                      fase.status !== "bloqueada" ? "pointer" : "default",
                  }}
                >
                  <div className="fase-icon-wrapper">
                    {fase.status === "concluida" ? (
                      <div
                        className="fase-icon"
                        style={{ background: fase.cor }}
                      >
                        ✅
                      </div>
                    ) : fase.status === "atual" ? (
                      <div
                        className="fase-icon"
                        style={{
                          background: fase.cor,
                          border: "3px solid #FFD700",
                        }}
                      >
                        {fase.icone}
                      </div>
                    ) : (
                      <div
                        className="fase-icon"
                        style={{ background: "#333440" }}
                      >
                        🔒
                      </div>
                    )}

                    {fase.status === "atual" && (
                      <div className="pulse-ring"></div>
                    )}
                  </div>

                  <div className="fase-info">
                    <h3>{fase.titulo}</h3>
                    <p>{fase.subtitulo}</p>
                    <div className={`status-badge ${fase.status}`}>
                      {fase.status === "concluida" && "✅ Concluída"}
                      {fase.status === "atual" && "⚡ Em andamento"}
                      {fase.status === "bloqueada" && "🔒 Bloqueada"}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}

export default function Missoes() {
  return (
    <RequireAuth>
      {(perfil, { sair }) => <MissoesContent perfil={perfil} sair={sair} />}
    </RequireAuth>
  );
}