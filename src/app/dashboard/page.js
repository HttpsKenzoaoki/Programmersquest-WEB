"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import RequireAuth from "../../components/RequireAuth";
import { listarProgresso, listarTarefas } from "../../lib/api";
import { logout } from "../../lib/auth";
import "./dashboard.css";

function Dashboard({ perfil }) {
  const router = useRouter();
  const [tarefas, setTarefas] = useState([]);
  const [progresso, setProgresso] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [popup, setPopup] = useState(null);

  useEffect(() => {
    async function carregar() {
      try {
        if (!perfil.turmaId) return;
        const [tarefasDaTurma, progressoDoAluno] = await Promise.all([
          listarTarefas(perfil.turmaId),
          listarProgresso(perfil.uid),
        ]);
        setTarefas(tarefasDaTurma);
        setProgresso(progressoDoAluno);
      } catch {
        // sem dados ainda: mantém vazio
      } finally {
        setCarregando(false);
      }
    }
    carregar();
  }, [perfil]);

  async function sair() {
    await logout();
    router.replace("/login");
  }

  const xpNoNivel = (perfil.xpTotal || 0) % 100;
  const xpPercent = Math.min(100, Math.round((xpNoNivel / 100) * 100));
  const proximoNivel = Math.floor((perfil.xpTotal || 0) / 100) + 2;

  const progressoPorTarefa = Object.fromEntries(
    progresso.map((p) => [p.tarefaId, p]),
  );
  const concluidas = progresso.filter((p) => p.status === "concluida").length;
  const emAndamento = progresso.filter(
    (p) => p.status === "em-andamento",
  ).length;

  const seloStatus = {
    concluida: "✅ Concluída",
    "em-andamento": "⏳ Em andamento",
    disponivel: "▶ Disponível",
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
          </div>
        </div>

        <button className="daily-btn" onClick={sair}>
          🚪 Sair
        </button>

        <nav>
          <a href="/dashboard" className="active">🏠 Início</a>
          <Link href="/trilhas">📚 Trilhas</Link>
          <a href="/missoes">🗺️ Missões</a>
          <a href="/aprendizado">📖 Aprendizado</a>
          <a href="/inventario">🎒 Inventário</a>
          <a href="/ranking">🏆 Ranking</a>
          <a href="/configuracoes">⚙️ Configurações</a>
        </nav>
      </aside>

      <section className="content">
        <header className="hero-status">
          <div>
            <h2>Status do Herói</h2>
            <p>Continue sua jornada, jovem programadora.</p>
          </div>

          <div className="bars">
            <div>
              <div className="bar-text">
                <span>Experiência</span>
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
                <span>Trilha</span>
                <span className="trilha-label">{perfil.trilha}</span>
              </div>
              <div className="bar">
                <div
                  className="mana"
                  style={{ width: perfil.trilha === "avancado" ? "100%" : "60%" }}
                ></div>
              </div>
            </div>
          </div>
        </header>

        <div className="grid">
          <section className="quests">
            <h3>🗺️ Tarefas Ativas</h3>

            {carregando ? (
              <p className="vazio">Carregando tarefas...</p>
            ) : tarefas.length === 0 ? (
              <p className="vazio">
                Nenhuma tarefa vinculada à sua turma ainda.
              </p>
            ) : (
              <div className="quest-list">
                {tarefas.map((tarefa) => {
                  const prog = progressoPorTarefa[tarefa.tarefaId];
                  return (
                    <div
                      key={tarefa.tarefaId}
                      className={`quest-card ${prog?.status === "concluida" ? "done" : ""} ${prog?.status === "bloqueada" ? "locked" : ""}`}
                    >
                      <div className="icon">📜</div>
                      <h4>{tarefa.titulo}</h4>
                      <p>{tarefa.descricao}</p>

                      <div className="quest-footer">
                        <span>+{tarefa.xpRecompensa} XP</span>
                        <button onClick={() => setPopup(tarefa)}>
                          {prog ? seloStatus[prog.status] || "Ver" : "Começar"}
                        </button>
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
              <p>✅ {concluidas} tarefas concluídas</p>
              <p>⏳ {emAndamento} tarefas em andamento</p>
              <p>📌 {tarefas.length - concluidas} tarefas restantes</p>
            </div>

            <div className="panel-card">
              <h3>📖 Aprendizado</h3>
              <p>Explore as trilhas para dominar a lógica de programação.</p>
              <a href="/aprendizado" className="botao-verde">
                Ir para Aprendizado
              </a>
            </div>
          </aside>
        </div>
      </section>

      {popup && (
        <div className="popup-bg">
          <div className="popup-card">
            <button className="close-btn" onClick={() => setPopup(null)}>
              ✕
            </button>
            <h2>📜 {popup.titulo}</h2>
            <p>{popup.descricao}</p>
            <p>
              <strong>Linguagem:</strong> {popup.linguagem} ·{" "}
              <strong>Nível:</strong> {popup.nivel}
            </p>
            <p>
              <strong>Tipo:</strong> {popup.tipo} ·{" "}
              <strong>Recompensa:</strong> +{popup.xpRecompensa} XP
            </p>
            <button onClick={() => setPopup(null)}>Entendi</button>
          </div>
        </div>
      )}
    </main>
  );
}

export default function DashboardPage() {
  return <RequireAuth>{(perfil) => <Dashboard perfil={perfil} />}</RequireAuth>;
}
