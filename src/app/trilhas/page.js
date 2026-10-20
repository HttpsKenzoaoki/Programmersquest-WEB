"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { cursosDisponiveis } from '@/data/courses';
import TrackIntroModal from '@/components/course/TrackIntroModal';
import RequireAuth from '@/components/RequireAuth';
import './trilhas.css';

function TrilhasHubContent({ perfil }) {
  const router = useRouter();
  const [modalCurso, setModalCurso] = useState(null);
  const [mostrarGuiaMetodologia, setMostrarGuiaMetodologia] = useState(false);

  return (
    <main className="trilhas-hub-page">
      <section className="trilhas-hub-container">
        {/* Cabeçalho do Hub */}
        <header className="trilhas-hub-header">
          <div className="header-content">
            <button className="btn-voltar-hub" onClick={() => router.push('/missoes')}>
              ← Voltar ao Mapa
            </button>
            <div className="header-text-block">
              <h1>📚 Escolha Sua Trilha</h1>
              <p>
                Selecione sua linguagem de programação, assista a tutoriais, resolva desafios práticos com editor de código e suba de nível!
              </p>
            </div>
            {perfil && (
              <div className="heroi-badge-hub">
                <span className="heroi-badge-avatar">🧙‍♂️</span>
                <div>
                  <div className="heroi-badge-nome">
                    {perfil.nome} · <span>Nível {perfil.nivel || 1}</span>
                  </div>
                  <div className="heroi-badge-xp">
                    ⭐ {perfil.xpTotal || 0} XP · 🔥 {perfil.streak || 0}d
                  </div>
                </div>
              </div>
            )}
          </div>
        </header>

        {/* Banner de Introdução: Como Funcionam as Trilhas */}
        <section className="trilha-intro-banner">
          <div className="intro-banner-content">
            <div className="intro-banner-icon">🧭</div>
            <div className="intro-banner-text">
              <h2>Como funcionam as Trilhas no Programmer&apos;s Quest?</h2>
              <p>
                Uma metodologia gamificada inspirada nas melhores plataformas de cursos tech (Rocketseat, Alura, Coursera), com 5 pilares para o seu aprendizado definitivo.
              </p>
            </div>
            <button
              className="btn-toggle-metodologia"
              onClick={() => setMostrarGuiaMetodologia(!mostrarGuiaMetodologia)}
            >
              {mostrarGuiaMetodologia ? '▲ Ocultar Dinâmica' : '▼ Ver Como Vai Ser as Trilhas'}
            </button>
          </div>

          {mostrarGuiaMetodologia && (
            <div className="metodologia-grid animate-fade">
              <div className="metodologia-card">
                <span className="met-icon">📖</span>
                <h3>1. Aulas Teóricas</h3>
                <p>Conceitos objetivos, exemplos claros e quizzes de fixação imediatos (+50 XP).</p>
              </div>

              <div className="metodologia-card">
                <span className="met-icon">📺</span>
                <h3>2. Vídeos Tutoriais</h3>
                <p>Player integrado com tutoriais oficiais e espaço para você anexar seus próprios vídeos.</p>
              </div>

              <div className="metodologia-card">
                <span className="met-icon">⚔️</span>
                <h3>3. Desafios Monaco</h3>
                <p>Editor idêntico ao VS Code com execução e verificação de testes em tempo real.</p>
              </div>

              <div className="metodologia-card">
                <span className="met-icon">🎯</span>
                <h3>4. Exercícios Extras</h3>
                <p>Múltiplos exercícios opcionais por fase para treinar sem limites e acumular XP no perfil.</p>
              </div>

              <div className="metodologia-card">
                <span className="met-icon">👑</span>
                <h3>5. O Boss Final</h3>
                <p>Um grande projeto integrador ao fim de cada trilha para consagrar sua maestria.</p>
              </div>
            </div>
          )}
        </section>

        {/* Grid de Cards de Trilhas */}
        <div className="trilhas-grid">
          {cursosDisponiveis.map((trilha) => {
            const totalOpcionais = trilha.modulos.reduce(
              (acc, m) => acc + (m.exerciciosOpcionais?.length || 0),
              0
            );

            return (
              <div
                key={trilha.id}
                className="trilha-card"
                style={{
                  '--trilha-cor': trilha.cor,
                  '--trilha-bg': trilha.corBg,
                  '--trilha-borda': trilha.corBorda,
                }}
              >
                <div className="trilha-icon-area">
                  <div className="trilha-icon-bg">
                    <span className="trilha-icon">{trilha.icone}</span>
                  </div>

                  {/* Badges distintivas */}
                  {trilha.badgeTipo === 'real' ? (
                    <span className="trilha-badge-novo">
                      ✨ EXECUÇÃO REAL
                    </span>
                  ) : (
                    <span className="trilha-badge-beta">
                      🧪 BETA | SEM EXECUÇÃO REAL
                    </span>
                  )}
                </div>

                <div className="trilha-info">
                  <span className="trilha-subtitulo">{trilha.subtitulo}</span>
                  <h2 className="trilha-titulo">{trilha.titulo}</h2>
                  <p className="trilha-descricao">{trilha.descricaoCurta}</p>

                  <div className="trilha-tags">
                    <span className="trilha-tag">⏱️ {trilha.duracaoEstimada}</span>
                    <span className="trilha-tag">⭐ {trilha.xpTotalEstimado} XP</span>
                    <span className="trilha-tag">🎯 +{totalOpcionais} Opcionais</span>
                    <span className="trilha-tag">📺 Vídeos Integrados</span>
                  </div>

                  {trilha.badgeTipo === 'beta' && (
                    <div className="trilha-aviso-beta-box">
                      ⚠️ Modo Beta: Validação estática de requisitos de código.
                    </div>
                  )}

                  <div className="trilha-footer">
                    <button
                      className="trilha-btn-secundario"
                      onClick={(e) => {
                        e.stopPropagation();
                        setModalCurso(trilha);
                      }}
                    >
                      ℹ️ Ver Apresentação
                    </button>

                    <button
                      className="trilha-btn"
                      onClick={() => router.push(`/trilhas/${trilha.id}`)}
                    >
                      ⚔️ Acessar Trilha
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Modal de Introdução da Trilha Selecionada */}
      <TrackIntroModal
        isOpen={!!modalCurso}
        onClose={() => setModalCurso(null)}
        curso={modalCurso}
      />
    </main>
  );
}

export default function TrilhasHub() {
  return (
    <RequireAuth>
      {(perfil) => <TrilhasHubContent perfil={perfil} />}
    </RequireAuth>
  );
}
