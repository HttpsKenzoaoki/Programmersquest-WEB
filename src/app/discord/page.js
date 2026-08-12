import '../info.css';
import Link from 'next/link';

export default function DiscordPage() {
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

        <div className="info-eyebrow">💬 Comunidade</div>
        <h1 className="info-title">
          Servidor do <span className="info-gradient">Discord</span>
        </h1>
        <p className="info-lead">
          A taverna oficial do Programmer&apos;s Quest: tire dúvidas, compartilhe conquistas
          e forme equipes para as missões em grupo.
        </p>

        <div className="info-grid">
          <div className="info-card">
            <span className="info-card-icon">❓</span>
            <h3>Canal de Dúvidas</h3>
            <p>Emperrou em uma missão? Aventureiros e mentores respondem suas dúvidas de código.</p>
          </div>
          <div className="info-card">
            <span className="info-card-icon">🏆</span>
            <h3>Conquistas e Streaks</h3>
            <p>Exiba suas badges, níveis e streaks conquistados dentro da plataforma.</p>
          </div>
          <div className="info-card">
            <span className="info-card-icon">⚔</span>
            <h3>Missões em Grupo</h3>
            <p>Forme grupos de estudo e encarem desafios épicos juntos.</p>
          </div>
          <div className="info-card">
            <span className="info-card-icon">📢</span>
            <h3>Novidades do Reino</h3>
            <p>Fique por dentro de novas trilhas, eventos e atualizações da plataforma.</p>
          </div>
        </div>

        <div className="info-cta-group">
          <span className="info-badge-epic">🔒 O convite do servidor será liberado na 17ª Bentotec 2026</span>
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
