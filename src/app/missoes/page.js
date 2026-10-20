"use client";

import "./missoes.css";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Missoes() {
  const router = useRouter();

  const fases = [
    { 
      id: 1, 
      titulo: "Lógica Básica", 
      subtitulo: "Primeiro Código", 
      icone: "💡", 
      status: "concluida",
      rota: "/trilhas/primeiro-codigo",
      cor: "#FFD700",
      x: 400, y: 70
    },
    { 
      id: 2, 
      titulo: "Variáveis", 
      subtitulo: "Guardar Valores", 
      icone: "📦", 
      status: "concluida",
      rota: "/trilhas/variaveis",
      cor: "#4CAF50",
      x: 140, y: 195
    },
    { 
      id: 3, 
      titulo: "Loops", 
      subtitulo: "Repetições", 
      icone: "🔄", 
      status: "atual",
      rota: "/trilhas/loops",
      cor: "#5d3fd3",
      x: 660, y: 320
    },
    { 
      id: 4, 
      titulo: "Condicionais", 
      subtitulo: "If e Else", 
      icone: "🔀", 
      status: "bloqueada",
      rota: "/trilhas/condicionais",
      cor: "#666",
      x: 140, y: 445
    },
    { 
      id: 5, 
      titulo: "Funções", 
      subtitulo: "Blocos Reutilizáveis", 
      icone: "🧩", 
      status: "bloqueada",
      rota: "/trilhas/funcoes",
      cor: "#666",
      x: 660, y: 570
    },
    { 
      id: 6, 
      titulo: "Desafio Final", 
      subtitulo: "Boss da Jornada", 
      icone: "👑", 
      status: "bloqueada", 
      boss: true,
      rota: "/trilhas/desafio-final",
      cor: "#FF4444",
      x: 400, y: 660
    },
  ];

  const MAP_W = 800;
  const MAP_H = 740;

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
      alert(`🔒 Esta fase ainda está bloqueada! Complete as fases anteriores para desbloqueá-la.`);
      return;
    }
    router.push(fase.rota);
  };

  return (
    <main className="missoes-page">
      <aside className="sidebar">
        <h1>🧙 Programmer&apos;s Quest</h1>

        <div className="perfil">
          <div className="avatar">🧙‍♂️</div>
          <div>
            <h2>Level 14</h2>
            <p>⚡ Mana: 450/500</p>
          </div>
        </div>

        <nav>
          <a href="/dashboard">🏠 Início</a>
          <Link href="/trilhas">📚 Trilhas</Link>
          <a href="/missoes" className="active">🗺️ Missões</a>
          <a href="/aprendizado">📖 Aprendizado</a>
          <a href="/inventario">🎒 Inventário</a>
          <a href="/ranking">🏆 Ranking</a>
          <a href="/configuracoes">⚙️ Configurações</a>
        </nav>
      </aside>

      <section className="content">
        <header className="map-header">
          <h1>🗺️ Reino da Programação</h1>
          <p>⚔️ Complete as fases para desbloquear novos conteúdos e evoluir no jogo!</p>

          <div className="progress-area">
            <span>📊 3/8 missões concluídas</span>
            <div className="progress-bar">
              <div style={{ width: "38%" }}></div>
            </div>
          </div>
        </header>

        <section className="mapa-container">
          <div className="mapa">
            {/* SVG para as linhas de conexão */}
            <svg className="linhas-svg" viewBox={`0 0 ${MAP_W} ${MAP_H}`} preserveAspectRatio="none">
              {linhas.map((linha, i) => (
                <path
                  key={i}
                  d={linha.d}
                  className={`linha-caminho ${linha.bloqueada ? "bloqueada" : ""}`}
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
                  position: 'absolute',
                  left: `${(fase.x / MAP_W) * 100}%`,
                  top: `${(fase.y / MAP_H) * 100}%`,
                }}
              >
                <div className={`fase-card ${fase.status}`}>
                  <div 
                    className="fase-icon-wrapper"
                    onClick={() => handleFaseClick(fase)}
                    style={{ cursor: fase.status !== "bloqueada" ? "pointer" : "default" }}
                  >
                    {fase.status === "concluida" ? (
                      <div className="fase-icon" style={{ background: fase.cor }}>
                        ✅
                      </div>
                    ) : fase.status === "atual" ? (
                      <div className="fase-icon" style={{ background: fase.cor, border: '3px solid #FFD700' }}>
                        {fase.icone}
                      </div>
                    ) : (
                      <div className="fase-icon" style={{ background: '#333440' }}>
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