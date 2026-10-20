"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import RequireAuth from "../../components/RequireAuth";
import { listarProgresso } from "../../lib/api";
import { cursosDisponiveis } from "../../data/courses";
import "./aprendizado.css";

function AprendizadoContent({ perfil }) {
  const router = useRouter();
  const [progressoApi, setProgressoApi] = useState([]);
  const [filtroCurso, setFiltroCurso] = useState("todos");

  useEffect(() => {
    async function carregar() {
      try {
        const lista = await listarProgresso(perfil.uid);
        setProgressoApi(Array.isArray(lista) ? lista : []);
      } catch {
        setProgressoApi([]);
      }
    }
    carregar();
  }, [perfil.uid]);

  const modulosComStatus = useMemo(() => {
    const concluidosSet = new Set();

    progressoApi.forEach((p) => {
      if (p.status === "concluida" && p.tarefaId?.startsWith("trilha_")) {
        concluidosSet.add(p.tarefaId);
      }
    });

    cursosDisponiveis.forEach((curso) => {
      if (typeof window !== "undefined") {
        try {
          const local = JSON.parse(
            localStorage.getItem(`pq_progresso_curso_${curso.id}`) || "{}",
          );
          Object.keys(local).forEach((modId) => {
            if (local[modId]?.desafioConcluido) {
              concluidosSet.add(`trilha_${curso.id}_${modId}`);
            }
          });
        } catch {
          // ignora
        }
      }
    });

    const lista = [];
    cursosDisponiveis.forEach((curso) => {
      let encontrouAtualNoCurso = false;
      curso.modulos.forEach((mod) => {
        const chave = `trilha_${curso.id}_${mod.id}`;
        const concluido = concluidosSet.has(chave);
        let status = "bloqueado";
        if (concluido) {
          status = "completo";
        } else if (!encontrouAtualNoCurso) {
          status = "atual";
          encontrouAtualNoCurso = true;
        }
        lista.push({
          chave,
          cursoId: curso.id,
          cursoTitulo: curso.titulo,
          cursoIcone: curso.icone,
          id: mod.id,
          numero: mod.numero,
          titulo: `${mod.titulo} (${curso.titulo})`,
          descricao: mod.aula?.titulo || mod.subtitulo,
          icone: mod.icone,
          xp: mod.xpModulo || 150,
          status,
          rotaAula: `/trilhas/${curso.id}?modulo=${mod.id}&aba=aula`,
          rotaDesafio: `/trilhas/${curso.id}?modulo=${mod.id}&aba=desafio`,
        });
      });
    });

    return lista;
  }, [progressoApi]);

  const modulosVisiveis = useMemo(() => {
    if (filtroCurso === "todos") return modulosComStatus;
    return modulosComStatus.filter((m) => m.cursoId === filtroCurso);
  }, [modulosComStatus, filtroCurso]);

  const concluidos = modulosVisiveis.filter((m) => m.status === "completo");
  const emAndamento = modulosVisiveis.filter((m) => m.status === "atual");
  const bloqueados = modulosVisiveis.filter((m) => m.status === "bloqueado");

  return (
    <main className="aprendizado-page">
      <section className="aprendizado-container">
        <header className="aprendizado-header">
          <div>
            <h1>📖 Área de Aprendizado</h1>
            <p>
              Herói <strong>{perfil.nome}</strong> (Nível {perfil.nivel || 1} ·{" "}
              {perfil.xpTotal || 0} XP) — acompanhe seu domínio nos módulos de estudo.
            </p>
          </div>

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <Link href="/trilhas">📚 Hub de Trilhas</Link>
            <Link href="/dashboard">← Voltar ao Dashboard</Link>
          </div>
        </header>

        <section className="resumo-grid">
          <div className="resumo-card">
            <h3>✅ Conteúdos concluídos</h3>
            <strong>{concluidos.length}</strong>
            <p>
              {concluidos.length > 0
                ? concluidos.map((m) => m.titulo).slice(0, 3).join(", ")
                : "Complete seu primeiro módulo para registrar aqui!"}
            </p>
          </div>

          <div className="resumo-card">
            <h3>⏳ Em andamento</h3>
            <strong>{emAndamento.length}</strong>
            <p>
              {emAndamento.length > 0
                ? emAndamento.map((m) => m.titulo).join(", ")
                : "Todos os módulos disponíveis foram concluídos!"}
            </p>
          </div>

          <div className="resumo-card">
            <h3>🔒 Próximos na Jornada</h3>
            <strong>{bloqueados.length}</strong>
            <p>
              {bloqueados.length > 0
                ? bloqueados.map((m) => m.titulo).slice(0, 3).join(", ")
                : "Você desbloqueou todos os módulos!"}
            </p>
          </div>
        </section>

        <section className="trilha">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "12px",
              marginBottom: "18px",
            }}
          >
            <h2 style={{ margin: 0 }}>🧭 Trilha de Conhecimento</h2>
            <div style={{ display: "flex", gap: "8px" }}>
              {[
                { id: "todos", label: "Todas as Trilhas" },
                { id: "javascript", label: "⚡ JavaScript" },
                { id: "c", label: "⚙️ Linguagem C" },
              ].map((aba) => (
                <button
                  key={aba.id}
                  onClick={() => setFiltroCurso(aba.id)}
                  style={{
                    background:
                      filtroCurso === aba.id ? "#5d3fd3" : "rgba(30,31,42,0.8)",
                    color: "#fff",
                    border: "1px solid rgba(202,190,255,0.2)",
                    borderRadius: "10px",
                    padding: "8px 14px",
                    fontWeight: "bold",
                    cursor: "pointer",
                  }}
                >
                  {aba.label}
                </button>
              ))}
            </div>
          </div>

          <div className="modulos">
            {modulosVisiveis.map((mod) => (
              <div key={mod.chave} className={`modulo ${mod.status}`}>
                <span>
                  {mod.status === "completo"
                    ? "✅"
                    : mod.status === "atual"
                    ? mod.icone
                    : "🔒"}
                </span>
                <div>
                  <h3>
                    Fase {mod.numero}: {mod.titulo}{" "}
                    <small style={{ color: "#ffdb3c", fontSize: "12px" }}>
                      (+{mod.xp} XP)
                    </small>
                  </h3>
                  <p>{mod.descricao}</p>
                </div>
                <div style={{ display: "flex", gap: "8px" }}>
                  <button onClick={() => router.push(mod.rotaAula)}>
                    {mod.status === "completo"
                      ? "📖 Revisar Aula"
                      : mod.status === "atual"
                      ? "▶️ Continuar"
                      : "📖 Espiar Aula"}
                  </button>
                  <button
                    onClick={() => router.push(mod.rotaDesafio)}
                    style={{ background: "#333440" }}
                  >
                    ⚔️ Desafio
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}

export default function Aprendizado() {
  return (
    <RequireAuth>
      {(perfil) => <AprendizadoContent perfil={perfil} />}
    </RequireAuth>
  );
}