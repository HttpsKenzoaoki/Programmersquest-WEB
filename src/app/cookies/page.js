import '../info.css';
import Link from 'next/link';

export default function CookiesPage() {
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

        <div className="info-eyebrow">🍪 Suporte</div>
        <h1 className="info-title">
          Política de <span className="info-gradient">Cookies</span>
        </h1>
        <p className="info-lead">
          Os pequenos pergaminhos que melhoram sua jornada: saiba quais cookies
          utilizamos e como gerenciá-los.
        </p>

        <div className="info-text-block">
          <section>
            <h2>1. O que são cookies?</h2>
            <p>
              Cookies são pequenos arquivos de texto armazenados no seu navegador que ajudam
              a lembrar preferências e manter sua sessão de login ativa.
            </p>
          </section>
          <section>
            <h2>2. Cookies que utilizamos</h2>
            <ul>
              <li><strong>Essenciais:</strong> mantêm você autenticado durante a sessão (Firebase Auth);</li>
              <li><strong>De preferência:</strong> guardam escolhas de interface;</li>
              <li><strong>Analíticos:</strong> nos ajudam a entender como a plataforma é usada, de forma anônima.</li>
            </ul>
          </section>
          <section>
            <h2>3. Como gerenciar</h2>
            <p>
              Você pode bloquear ou apagar cookies nas configurações do seu navegador.
              Atenção: sem os cookies essenciais, o login e o salvamento do progresso
              podem não funcionar corretamente.
            </p>
          </section>
          <section>
            <h2>4. Atualizações</h2>
            <p>
              Esta política pode ser atualizada conforme a evolução do projeto.
              Alterações relevantes serão publicadas nesta página.
            </p>
          </section>
        </div>

        <div className="info-cta-group">
          <Link href="/privacidade" className="info-btn-secondary">Ver Política de Privacidade</Link>
        </div>
      </main>

      <footer className="info-footer">
        <p>© 2026 PROGRAMMER&apos;S QUEST. TODOS OS DIREITOS RESERVADOS.</p>
      </footer>
    </div>
  );
}
