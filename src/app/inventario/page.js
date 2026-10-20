"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import RequireAuth from "../../components/RequireAuth";
import { listarProgresso } from "../../lib/api";
import "../dashboard/dashboard.css";

function InventarioContent({ perfil, sair }) {
  const router = useRouter();
  const [progresso, setProgresso] = useState([]);

  useEffect(() => {
    listarProgresso(perfil.uid)
      .then((res) => setProgresso(Array.isArray(res) ? res : []))
      .catch(() => setProgresso([]));
  }, [perfil.uid]);

  const estatisticas = useMemo(() => {
    const concluidas = progresso.filter((p) => p.status === "concluida");
    const temJS = concluidas.some((p) =>
      p.tarefaId?.includes("javascript"),
    );
    const temC = concluidas.some((p) => p.tarefaId?.startsWith("trilha_c_"));
    const notaMaxima = concluidas.filter((p) => (p.melhorNota ?? 0) >= 100).length;
    return {
      totalConcluidas: concluidas.length,
      temJS,
      temC,
      notaMaxima,
    };
  }, [progresso]);

  const artefatos = [
    {
      id: "grimorio-iniciante",
      icone: "📘",
      nome: "Grimório do Aprendiz",
      raridade: "Comum",
      cor: "#3b82f6",
      descricao: "Concedido a todo herói que desperta para a arte da programação.",
      desbloqueado: true,
      requisito: "Criar identidade no Reino",
    },
    {
      id: "chama-streak",
      icone: "🔥",
      nome: "Chama da Constância",
      raridade: "Raro",
      cor: "#f59e0b",
      descricao: "Brilha intensamente para heróis que mantêm o hábito de estudo em dia.",
      desbloqueado: (perfil.streak || 0) >= 1,
      requisito: "Acessar a plataforma e manter Streak ativo",
    },
    {
      id: "primeira-missao",
      icone: "⚔️",
      nome: "Lâmina do Primeiro Algoritmo",
      raridade: "Raro",
      cor: "#8b5cf6",
      descricao: "Forjada ao concluir com êxito sua primeira missão de código.",
      desbloqueado: estatisticas.totalConcluidas >= 1 || (perfil.xpTotal || 0) > 0,
      requisito: "Concluir 1 missão ou ganhar XP",
    },
    {
      id: "cetro-js",
      icone: "⚡",
      nome: "Cetro Relâmpago de JavaScript",
      raridade: "Épico",
      cor: "#eab308",
      descricao: "Canaliza o poder da execução assíncrona e interativa da Web.",
      desbloqueado: estatisticas.temJS,
      requisito: "Concluir um módulo na Trilha de JavaScript",
    },
    {
      id: "escudo-c",
      icone: "⚙️",
      nome: "Escudo de Aço da Linguagem C",
      raridade: "Épico",
      cor: "#06b6d4",
      descricao: "Proteção ancestral forjada nos fundamentos de memória e compilação.",
      desbloqueado: estatisticas.temC,
      requisito: "Concluir um módulo na Trilha de Linguagem C",
    },
    {
      id: "cristal-xp",
      icone: "💎",
      nome: "Cristal de Sabedoria (100+ XP)",
      raridade: "Épico",
      cor: "#ec4899",
      descricao: "Condensa a experiência acumulada em múltiplas batalhas lógicas.",
      desbloqueado: (perfil.xpTotal || 0) >= 100,
      requisito: "Acumular pelo menos 100 XP no perfil",
    },
    {
      id: "perfeicao-mb",
      icone: "🏅",
      nome: "Insígnia Menção MB",
      raridade: "Lendário",
      cor: "#22c55e",
      descricao: "Outorgada aos heróis que atingem 100% de aproveitamento em desafios.",
      desbloqueado: estatisticas.notaMaxima >= 1,
      requisito: "Obter nota 100% em qualquer tarefa ou desafio",
    },
    {
      id: "coroa-arcano",
      icone: "👑",
      nome: "Coroa do Arcano Mestre",
      raridade: "Lendário",
      cor: "#ffdb3c",
      descricao: "O artefato supremo para veteranos que dominaram 5 ou mais desafios.",
      desbloqueado:
        estatisticas.totalConcluidas >= 5 || (perfil.nivel || 1) >= 4,
      requisito: "Concluir 5 atividades ou atingir Nível 4",
    },
  ];

  const desbloqueadosCount = artefatos.filter((a) => a.desbloqueado).length;

  async function handleSair() {
    await sair();
    router.replace("/login");
  }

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
          <Link href="/inventario" className="active">
            🎒 Inventário
          </Link>
          <Link href="/ranking">🏆 Ranking</Link>
          <Link href="/configuracoes">⚙️ Configurações</Link>
        </nav>
      </aside>

      <section className="content">
        <header className="hero-status">
          <div>
            <h2>🎒 Inventário &amp; Relíquias</h2>
            <p>
              Colecione artefatos mágicos e conquistas conforme resolve desafios e sobe de nível!
            </p>
          </div>

          <div className="bars">
            <div>
              <div className="bar-text">
                <span>Artefatos Desbloqueados</span>
                <span>
                  {desbloqueadosCount} / {artefatos.length}
                </span>
              </div>
              <div className="bar">
                <div
                  className="xp"
                  style={{
                    width: `${Math.round((desbloqueadosCount / artefatos.length) * 100)}%`,
                  }}
                ></div>
              </div>
            </div>
          </div>
        </header>

        <div className="quest-list">
          {artefatos.map((item) => (
            <div
              key={item.id}
              className={`quest-card ${item.desbloqueado ? "done" : "locked"}`}
              style={{
                borderColor: item.desbloqueado
                  ? `${item.cor}66`
                  : "rgba(202, 190, 255, 0.12)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div
                  className="icon"
                  style={{
                    border: `2px solid ${item.desbloqueado ? item.cor : "#484554"}`,
                  }}
                >
                  {item.desbloqueado ? item.icone : "🔒"}
                </div>
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: "bold",
                    padding: "4px 10px",
                    borderRadius: "999px",
                    background: item.desbloqueado ? `${item.cor}25` : "#333440",
                    color: item.desbloqueado ? item.cor : "#9b96ad",
                  }}
                >
                  {item.raridade}
                </span>
              </div>

              <h4>{item.nome}</h4>
              <p>{item.descricao}</p>

              <div className="quest-footer">
                <span
                  style={{
                    color: item.desbloqueado ? "#22c55e" : "#9b96ad",
                    fontSize: "12px",
                  }}
                >
                  {item.desbloqueado
                    ? "✅ Desbloqueado no seu Grimório"
                    : `🔒 Requisito: ${item.requisito}`}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default function InventarioPage() {
  return (
    <RequireAuth>
      {(perfil, { sair }) => <InventarioContent perfil={perfil} sair={sair} />}
    </RequireAuth>
  );
}
