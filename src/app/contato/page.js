import '../info.css';
import Link from 'next/link';

export default function ContatoPage() {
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

        <div className="info-eyebrow">📮 Suporte</div>
        <h1 className="info-title">
          Fale com a <span className="info-gradient">Equipe</span>
        </h1>
        <p className="info-lead">
          Dúvidas, sugestões ou parcerias? Os guardiões do reino estão prontos
          para ajudar.
        </p>

        <div className="info-grid">
          <div className="info-card">
            <span className="info-card-icon">🏫</span>
            <h3>Nossa Base</h3>
            <p>
              ETEC Bento Quirino<br />
              Desenvolvimento de Sistemas · 3º Ano<br />
              Campinas, SP
            </p>
          </div>
          <div className="info-card">
            <span className="info-card-icon">⚙</span>
            <h3>Kenzo Aoki</h3>
            <p>
              Backend Developer<br />
              NestJS, TypeScript e Firebase
            </p>
            <a href="https://www.linkedin.com/in/wiliam-kenzo-aoki-da-silva/" target="_blank" rel="noopener noreferrer" className="info-card-action">Visitar LinkedIn →</a>
          </div>
          <div className="info-card">
            <span className="info-card-icon">🎨</span>
            <h3>Maria Beatriz</h3>
            <p>
              Frontend Developer<br />
              React, Next.js e a experiência visual do RPG
            </p>
            <a href="https://www.linkedin.com/in/maria-beatriz-nascimento-alves/" target="_blank" rel="noopener noreferrer" className="info-card-action">Visitar LinkedIn →</a>
          </div>
        </div>

        <div className="info-cta-group">
          <Link href="/eventos" className="info-btn-primary-lg">🏆 Nos encontre na 17ª Bentotec 2026</Link>
          <Link href="/faq" className="info-btn-secondary">Ver FAQ</Link>
        </div>
      </main>

      <footer className="info-footer">
        <p>© 2026 PROGRAMMER&apos;S QUEST. TODOS OS DIREITOS RESERVADOS.</p>
      </footer>
    </div>
  );
}
