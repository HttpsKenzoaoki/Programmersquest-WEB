import '../info.css';
import Link from 'next/link';

export default function GuildasPage() {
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

        <div className="info-eyebrow">⚔ Comunidade</div>
        <h1 className="info-title">
          Guildas do <span className="info-gradient">Reino</span>
        </h1>
        <p className="info-lead">
          Nenhum mago evolui sozinho. Junte-se a uma guilda, complete missões em grupo
          e dispute o topo dos rankings com outros aventureiros do código.
        </p>

        <div className="info-grid">
          <div className="info-card">
            <span className="info-card-icon">🐣</span>
            <h3>Guilda dos Aprendizes</h3>
            <p>Para quem está começando a jornada: missões guiadas e ajuda dos veteranos do reino.</p>
            <Link href="/login" className="info-card-action">Entrar na Guilda →</Link>
          </div>
          <div className="info-card">
            <span className="info-card-icon">🧙</span>
            <h3>Magos do Backend</h3>
            <p>Especialistas em APIs, bancos de dados e feitiços que rodam no servidor.</p>
            <Link href="/login" className="info-card-action">Entrar na Guilda →</Link>
          </div>
          <div className="info-card">
            <span className="info-card-icon">🖌</span>
            <h3>Invocadores de Frontend</h3>
            <p>Interface é arte: domine React, CSS e toda a magia que o usuário enxerga.</p>
            <Link href="/login" className="info-card-action">Entrar na Guilda →</Link>
          </div>
          <div className="info-card">
            <span className="info-card-icon">🗄</span>
            <h3>Guardiões dos Dados</h3>
            <p>Protegem os tesouros do reino: modelagem, consultas e integridade dos dados.</p>
            <Link href="/login" className="info-card-action">Entrar na Guilda →</Link>
          </div>
        </div>

        <div className="info-cta-group">
          <Link href="/login" className="info-btn-primary-lg">⚡ Criar meu Herói e Entrar</Link>
          <Link href="/ranking" className="info-btn-secondary">Ver Rankings das Guildas</Link>
        </div>
      </main>

      <footer className="info-footer">
        <p>© 2026 PROGRAMMER&apos;S QUEST. TODOS OS DIREITOS RESERVADOS.</p>
      </footer>
    </div>
  );
}
