"use client";
import { useRouter } from 'next/navigation';
import './trilhas.css';

export default function TrilhasHub() {
  const router = useRouter();

  const trilhas = [
    {
      id: 'javascript',
      titulo: 'JavaScript',
      subtitulo: 'Trilha Interativa',
      descricao: 'Aprenda JavaScript com execução real no navegador. Escreva código e veja o resultado instantaneamente!',
      icone: '⚡',
      cor: '#F7DF1E',
      corBg: 'rgba(247, 223, 30, 0.08)',
      corBorda: 'rgba(247, 223, 30, 0.2)',
      tags: ['Execução Real', 'Navegador', 'Interativo'],
      fases: 6,
      rota: '/trilhas/js-primeiro-codigo',
      disponivel: true,
    },
    {
      id: 'c',
      titulo: 'Linguagem C',
      subtitulo: 'Trilha Clássica',
      descricao: 'Aprenda os fundamentos da programação com C, a linguagem que deu origem a muitas outras.',
      icone: '⚙️',
      cor: '#00599C',
      corBg: 'rgba(0, 89, 156, 0.08)',
      corBorda: 'rgba(0, 89, 156, 0.2)',
      tags: ['Fundamentos', 'Compilada', 'Clássica'],
      fases: 6,
      rota: '/trilhas/primeiro-codigo',
      disponivel: true,
    },
  ];

  return (
    <main className="trilhas-hub-page">
      <section className="trilhas-hub-container">
        <header className="trilhas-hub-header">
          <div className="header-content">
            <button className="btn-voltar-hub" onClick={() => router.push('/missoes')}>
              ← Voltar ao Mapa
            </button>
            <div>
              <h1>📚 Escolha Sua Trilha</h1>
              <p>Selecione a linguagem que deseja aprender e embarque na aventura!</p>
            </div>
          </div>
        </header>

        <div className="trilhas-grid">
          {trilhas.map((trilha) => (
            <div
              key={trilha.id}
              className={`trilha-card ${!trilha.disponivel ? 'bloqueada' : ''}`}
              style={{
                '--trilha-cor': trilha.cor,
                '--trilha-bg': trilha.corBg,
                '--trilha-borda': trilha.corBorda,
              }}
              onClick={() => trilha.disponivel && router.push(trilha.rota)}
            >
              <div className="trilha-icon-area">
                <div className="trilha-icon-bg">
                  <span className="trilha-icon">{trilha.icone}</span>
                </div>
                {trilha.id === 'javascript' && (
                  <span className="trilha-badge-novo">✨ EXECUÇÃO REAL</span>
                )}
              </div>

              <div className="trilha-info">
                <span className="trilha-subtitulo">{trilha.subtitulo}</span>
                <h2 className="trilha-titulo">{trilha.titulo}</h2>
                <p className="trilha-descricao">{trilha.descricao}</p>

                <div className="trilha-tags">
                  {trilha.tags.map((tag) => (
                    <span key={tag} className="trilha-tag">{tag}</span>
                  ))}
                </div>

                <div className="trilha-footer">
                  <span className="trilha-fases">📖 {trilha.fases} fases</span>
                  <button className="trilha-btn" disabled={!trilha.disponivel}>
                    {trilha.disponivel ? '⚔️ Iniciar Jornada' : '🔒 Em breve'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
