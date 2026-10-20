"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import RequireAuth from "../../components/RequireAuth";
import {
  getConceito,
  getConfiguracoes,
  listarProgresso,
  listarTarefas,
} from "../../lib/api";
import "./dashboard.css";

const LABEL_LINGUAGEM = {
  javascript: "JavaScript",
  c: "Linguagem C",
  python: "Python",
  portugol: "Portugol",
};

const LABEL_TIPO = {
  scaffold: "Scaffold (Completar Código)",
  "codigo-livre": "Código Livre",
  correcao: "Correção de Código",
  "fill-in": "Preencher Lacunas",
  quiz: "Quiz",
};

function calcularConceitoLocal(escala, nota) {
  if (!Array.isArray(escala) || typeof nota !== "number") return null;
  for (const faixa of escala) {
    if (nota >= faixa.min && nota <= faixa.max) {
      return { conceito: faixa.conceito, cor: faixa.cor };
    }
  }
  return null;
}

function Dashboard({ perfil, sair }) {
  const router = useRouter();
  const [tarefas, setTarefas] = useState([]);
  const [progresso, setProgresso] = useState([]);
  const [escala, setEscala] = useState(null);
  const [conceitoPopup, setConceitoPopup] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [popup, setPopup] = useState(null);
  const [agora] = useState(() => Date.now());

  useEffect(() => {
    async function carregar() {
      try {
        const promessas = [
          perfil.turmaId
            ? listarTarefas(perfil.turmaId)
            : perfil.role === "professor"
            ? listarTarefas()
            : Promise.resolve([]),
          listarProgresso(perfil.uid).catch(() => []),
          perfil.turmaId
            ? getConfiguracoes(perfil.turmaId).catch(() => null)
            : Promise.resolve(null),
        ];
        const [tarefasDaTurma, progressoDoAluno, configTurma] =
          await Promise.all(promessas);
        setTarefas(Array.isArray(tarefasDaTurma) ? tarefasDaTurma : []);
        setProgresso(Array.isArray(progressoDoAluno) ? progressoDoAluno : []);
        if (configTurma?.escalaDeNota) {
          setEscala(configTurma.escalaDeNota);
        }
      } catch {
        // mantém vazio
      } finally {
        setCarregando(false);
      }
    }
    carregar();
  }, [perfil.uid, perfil.turmaId, perfil.role]);

  async function handleSair() {
    await sair();
    router.replace("/login");
  }

  const abrirDetalhesTarefa = async (tarefa) => {
    setPopup(tarefa);
    setConceitoPopup(null);
    const prog = progressoPorTarefa[tarefa.tarefaId];
    const turmaAlvo = perfil.turmaId || tarefa.turmaIds?.[0];
    if (prog && prog.tentativas > 0 && turmaAlvo) {
      const local = calcularConceitoLocal(escala, prog.melhorNota);
      if (local) {
        setConceitoPopup(local);
      } else {
        const remoto = await getConceito(turmaAlvo, prog.melhorNota).catch(
          () => null,
        );
        setConceitoPopup(remoto);
      }
    }
  };

  const xpNoNivel = (perfil.xpTotal || 0) % 100;
  const xpPercent = Math.min(100, Math.round((xpNoNivel / 100) * 100));
  const proximoNivel = Math.min(10, Math.floor((perfil.xpTotal || 0) / 100) + 2);

  const progressoPorTarefa = Object.fromEntries(
    progresso.map((p) => [p.tarefaId, p]),
  );

  // Conta tarefas da turma concluídas + módulos de trilha concluídos
  const concluidasTurma = tarefas.filter(
    (t) => progressoPorTarefa[t.tarefaId]?.status === "concluida",
  ).length;
  const emAndamentoTurma = tarefas.filter(
    (t) => progressoPorTarefa[t.tarefaId]?.status === "em-andamento",
  ).length;
  const atividadesTrilhaConcluidas = progresso.filter(
    (p) =>
      (p.tarefaId?.startsWith("trilha_") ||
        p.tarefaId?.startsWith("quiz_") ||
        p.tarefaId?.startsWith("opcional_")) &&
      p.status === "concluida",
  ).length;

  const percentualTrilha =
    tarefas.length > 0
      ? Math.round((concluidasTurma / tarefas.length) * 100)
      : Math.min(100, atividadesTrilhaConcluidas * 10);

  const seloStatus = {
    concluida: "✅ Concluída",
    "em-andamento": "⏳ Continuar",
    disponivel: "⚔️ Resolver",
    bloqueada: "🔒 Bloqueada",
  };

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
            {perfil.role === "professor" && (
              <span
                style={{
                  display: "inline-block",
                  marginTop: "4px",
                  background: "#ffdb3c",
                  color: "#1e1f2a",
                  fontSize: "11px",
                  fontWeight: "bold",
                  padding: "2px 8px",
                  borderRadius: "999px",
                }}
              >
                👑 Professor
              </span>
            )}
          </div>
        </div>

        <button className="daily-btn" onClick={handleSair}>
          🚪 Sair
        </button>

        <nav>
          <Link href="/dashboard" className="active">
            🏠 Início
          </Link>
          <Link href="/trilhas">📚 Trilhas</Link>
          <Link href="/missoes">🗺️ Missões</Link>
          <Link href="/aprendizado">📖 Aprendizado</Link>
          <Link href="/inventario">🎒 Inventário</Link>
          <Link href="/ranking">🏆 Ranking</Link>
          <Link href="/configuracoes">⚙️ Configurações</Link>
        </nav>
      </aside>

      <section className="content">
        <header className="hero-status">
          <div>
            <h2>Status do Herói</h2>
            <p>
              Bem-vindo(a), <strong>{perfil.nome}</strong>! Continue sua jornada épica na programação.
            </p>
          </div>

          <div className="bars">
            <div>
              <div className="bar-text">
                <span>Experiência ({perfil.xpTotal || 0} XP)</span>
                <span>
                  {xpPercent}% para o Nível {proximoNivel}
                </span>
              </div>
              <div className="bar">
                <div className="xp" style={{ width: `${xpPercent}%` }}></div>
              </div>
            </div>

            <div>
              <div className="bar-text">
                <span>Progresso Geral ({perfil.trilha || "iniciante"})</span>
                <span className="trilha-label">{percentualTrilha}%</span>
              </div>
              <div className="bar">
                <div
                  className="mana"
                  style={{ width: `${percentualTrilha}%` }}
                ></div>
              </div>
            </div>
          </div>
        </header>

        <div className="grid">
          <section className="quests">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "16px",
              }}
            >
              <h3 style={{ margin: 0 }}>🗺️ Tarefas Ativas da Turma</h3>
              {perfil.role === "professor" && (
                <Link
                  href="/configuracoes"
                  style={{
                    background: "#5d3fd3",
                    color: "#fff",
                    padding: "8px 14px",
                    borderRadius: "10px",
                    fontSize: "13px",
                    fontWeight: "bold",
                    textDecoration: "none",
                  }}
                >
                  ➕ Gerenciar Tarefas
                </Link>
              )}
            </div>

            {carregando ? (
              <p className="vazio">Carregando tarefas...</p>
            ) : tarefas.length === 0 ? (
              <div className="vazio">
                <p>Nenhuma tarefa vinculada à sua turma ainda.</p>
                <p style={{ marginTop: "8px", fontSize: "13px" }}>
                  Enquanto isso, pratique nas Trilhas Interativas de JavaScript e C!
                </p>
                <Link
                  href="/trilhas"
                  className="botao-verde"
                  style={{ marginTop: "14px" }}
                >
                  ⚔️ Explorar Trilhas de Estudo
                </Link>
              </div>
            ) : (
              <div className="quest-list">
                {tarefas.map((tarefa) => {
                  const prog = progressoPorTarefa[tarefa.tarefaId];
                  const prazoPassou =
                    tarefa.prazo &&
                    new Date(tarefa.prazo).getTime() < agora;
                  const statusEfetivo =
                    prog?.status || (prazoPassou ? "bloqueada" : "disponivel");
                  const conceitoCard =
                    prog && prog.tentativas > 0
                      ? calcularConceitoLocal(escala, prog.melhorNota)
                      : null;

                  return (
                    <div
                      key={tarefa.tarefaId}
                      className={`quest-card ${statusEfetivo === "concluida" ? "done" : ""} ${statusEfetivo === "bloqueada" ? "locked" : ""}`}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "flex-start",
                        }}
                      >
                        <div className="icon">📜</div>
                        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                          <span
                            style={{
                              fontSize: "11px",
                              background: "rgba(93, 63, 211, 0.25)",
                              color: "#cabeff",
                              padding: "3px 8px",
                              borderRadius: "999px",
                              fontWeight: "bold",
                            }}
                          >
                            {LABEL_LINGUAGEM[tarefa.linguagem] || tarefa.linguagem}
                          </span>
                          {conceitoCard && (
                            <span
                              style={{
                                fontSize: "11px",
                                background: `${conceitoCard.cor}25`,
                                border: `1px solid ${conceitoCard.cor}`,
                                color: conceitoCard.cor,
                                padding: "3px 8px",
                                borderRadius: "999px",
                                fontWeight: "bold",
                              }}
                            >
                              Conceito {conceitoCard.conceito} ({prog.melhorNota}%)
                            </span>
                          )}
                        </div>
                      </div>

                      <h4>{tarefa.titulo}</h4>
                      <p>{tarefa.descricao}</p>

                      {statusEfetivo === "bloqueada" && (
                        <p
                          style={{
                            color: "#ff6b6b",
                            fontSize: "12px",
                            marginTop: "8px",
                            fontWeight: "bold",
                          }}
                        >
                          🔒 Prazo encerrado
                        </p>
                      )}

                      <div className="quest-footer">
                        <div>
                          <span>
                            {prog?.xpGanho > 0
                              ? `⭐ ${prog.xpGanho}/${tarefa.xpRecompensa} XP ganhos`
                              : `+${tarefa.xpRecompensa} XP`}
                          </span>
                        </div>
                        <div style={{ display: "flex", gap: "8px" }}>
                          <button
                            onClick={() => abrirDetalhesTarefa(tarefa)}
                            style={{
                              background: "#333440",
                              padding: "10px 12px",
                              fontSize: "12px",
                            }}
                          >
                            ℹ️ Detalhes
                          </button>
                          <button
                            onClick={() =>
                              router.push(`/trilhas/tarefa/${tarefa.tarefaId}`)
                            }
                            style={{ fontSize: "12px", padding: "10px 14px" }}
                          >
                            {seloStatus[statusEfetivo] || "Começar"}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          <aside className="right-panel">
            <div className="panel-card">
              <h3>🏅 Seu Progresso</h3>
              <p>✅ {concluidasTurma} tarefas da turma concluídas</p>
              <p>⏳ {emAndamentoTurma} tarefas em andamento</p>
              <p>
                📌 {Math.max(0, tarefas.length - concluidasTurma)} tarefas restantes
              </p>
              <p style={{ marginTop: "8px", color: "#cabeff" }}>
                ⚡ {atividadesTrilhaConcluidas} atividades de trilha concluídas
              </p>
            </div>

            <div className="panel-card">
              <h3>📚 Trilhas &amp; Aprendizado</h3>
              <p>
                Domine JavaScript e Linguagem C com aulas teóricas, vídeos e desafios no editor Monaco.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <Link href="/trilhas" className="botao-verde">
                  ⚔️ Ir para as Trilhas
                </Link>
                <Link
                  href="/aprendizado"
                  className="botao-verde"
                  style={{ background: "#5d3fd3", color: "#fff", marginTop: 0 }}
                >
                  📖 Ver Progresso de Aprendizado
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {popup && (
        <div className="popup-bg" onClick={() => setPopup(null)}>
          <div className="popup-card" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setPopup(null)}>
              ✕
            </button>
            <h2>📜 {popup.titulo}</h2>
            <p>{popup.descricao}</p>
            <p>
              <strong>
                Linguagem: {LABEL_LINGUAGEM[popup.linguagem] || popup.linguagem} · Nível:{" "}
                {popup.nivel}
              </strong>
            </p>
            <p>
              <strong>
                Tipo: {LABEL_TIPO[popup.tipo] || popup.tipo} · Recompensa: +{popup.xpRecompensa} XP
              </strong>
            </p>

            {progressoPorTarefa[popup.tarefaId] && (
              <div
                style={{
                  background: "rgba(255,255,255,0.05)",
                  borderRadius: "12px",
                  padding: "12px",
                  marginBottom: "16px",
                  fontSize: "13px",
                }}
              >
                <div>
                  Status:{" "}
                  <strong style={{ display: "inline", color: "#ffdb3c" }}>
                    {progressoPorTarefa[popup.tarefaId].status}
                  </strong>
                </div>
                <div>
                  Melhor Nota:{" "}
                  <strong style={{ display: "inline", color: "#6ee7b7" }}>
                    {progressoPorTarefa[popup.tarefaId].melhorNota}%
                  </strong>{" "}
                  · XP Ganho:{" "}
                  <strong style={{ display: "inline", color: "#cabeff" }}>
                    +{progressoPorTarefa[popup.tarefaId].xpGanho} XP
                  </strong>
                </div>
                {conceitoPopup && (
                  <div style={{ marginTop: "6px" }}>
                    Conceito ETEC:{" "}
                    <strong
                      style={{
                        display: "inline",
                        color: conceitoPopup.cor || "#ffdb3c",
                      }}
                    >
                      {conceitoPopup.conceito}
                    </strong>
                  </div>
                )}
              </div>
            )}

            <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
              <button
                onClick={() => setPopup(null)}
                style={{ background: "#333440" }}
              >
                Fechar
              </button>
              <button
                onClick={() => router.push(`/trilhas/tarefa/${popup.tarefaId}`)}
              >
                ⚔️ Ir para o Desafio →
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default function DashboardPage() {
  return (
    <RequireAuth>
      {(perfil, { sair }) => <Dashboard perfil={perfil} sair={sair} />}
    </RequireAuth>
  );
}
