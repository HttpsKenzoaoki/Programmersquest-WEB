import '../info.css';
import Link from 'next/link';

export default function EventosPage() {
  return (
    <div className="info-container">
      <header className="info-navbar">
        <div className="info-navbar-inner">
          <Link href="/" className="info-brand">
            <div className="info-brand-icon">✦</div>
            <span>Programmers Quest</span>
          </Link>
          <div className="info-navbar-actions">
            <Link href="/login" className="info-link">Login</Link>
            <Link href="/" className="info-btn-primary">Voltar ao Início</Link>
          </div>
        </div>
      </header>

      <main className="info-main">
        <div className="info-glow info-glow-purple"></div>
        <div className="info-glow info-glow-pink"></div>

        <div className="info-eyebrow">📅 Eventos</div>
        <h1 className="info-title">
          Próximos <span className="info-gradient">Eventos</span>
        </h1>
        <p className="info-lead">
          As grandes reuniões do reino: feiras, competições e celebrações
          dos aventureiros do código.
        </p>

        <div className="info-grid">
          <div className="info-card">
            <span className="info-card-icon">🏆</span>
            <h3>17ª Bentotec 2026</h3>
            <p>
              Apresentação oficial do Programmer&apos;s Quest na feira de tecnologia
              da ETEC Bento Quirino, Campinas - SP.
            </p>
            <span className="info-badge-epic">📅 2026 · ETEC Bento Quirino</span>
          </div>
          <div className="info-card">
            <span className="info-card-icon">⚔</span>
            <h3>Torneio do Mago Arcano</h3>
            <p>
              Competição de desafios de código: quem resolver mais missões
              no menor tempo conquista o cajado lendário.
            </p>
            <span className="info-badge-epic">🔒 Em breve</span>
          </div>
          <div className="info-card">
            <span className="info-card-icon">🎓</span>
            <h3>Cerimônia de Graduação</h3>
            <p>
              Celebração dos aprendizes que completaram a trilha e se tornaram
              Magos Arcanos do desenvolvimento.
            </p>
            <span className="info-badge-epic">🔒 Em breve</span>
          </div>
        </div>

        <div className="info-cta-group">
          <Link href="/" className="info-btn-secondary">Voltar ao Início</Link>
        </div>
      </main>

      <footer className="info-footer">
        <p>© 2026 PROGRAMMER&apos;S QUEST. TODOS OS DIREITOS RESERVADOS.</p>
      </footer>
    </div>
  );
}
