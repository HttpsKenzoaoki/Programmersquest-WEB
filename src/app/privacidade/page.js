import '../info.css';
import Link from 'next/link';

export default function PrivacidadePage() {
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

        <div className="info-eyebrow">🔐 Suporte</div>
        <h1 className="info-title">
          Política de <span className="info-gradient">Privacidade</span>
        </h1>
        <p className="info-lead">
          Seus dados são tesouros protegidos: saiba como coletamos, usamos
          e guardamos suas informações.
        </p>

        <div className="info-text-block">
          <section>
            <h2>1. Dados coletados</h2>
            <p>Para o funcionamento da plataforma, coletamos:</p>
            <ul>
              <li>E-mail e senha (autenticação via Firebase Auth);</li>
              <li>Nome de usuário do herói;</li>
              <li>Progresso nas missões, XP e níveis conquistados.</li>
            </ul>
          </section>
          <section>
            <h2>2. Uso dos dados</h2>
            <p>
              Os dados são utilizados exclusivamente para autenticação, salvamento do progresso
              e funcionamento da gamificação (XP, níveis e rankings). Não vendemos nem
              compartilhamos informações pessoais com terceiros.
            </p>
          </section>
          <section>
            <h2>3. Armazenamento</h2>
            <p>
              As informações ficam armazenadas nos serviços do Firebase (Auth e Firestore),
              conforme as políticas de segurança do Google.
            </p>
          </section>
          <section>
            <h2>4. Seus direitos</h2>
            <p>
              Você pode solicitar a correção ou exclusão dos seus dados a qualquer momento,
              entrando em contato com a equipe do projeto.
            </p>
          </section>
          <section>
            <h2>5. Contato</h2>
            <p>
              Dúvidas sobre esta política podem ser enviadas pela página de
              contato da plataforma ou presencialmente na ETEC Bento Quirino.
            </p>
          </section>
        </div>

        <div className="info-cta-group">
          <Link href="/contato" className="info-btn-secondary">Falar com a equipe</Link>
        </div>
      </main>

      <footer className="info-footer">
        <p>© 2026 PROGRAMMER&apos;S QUEST. TODOS OS DIREITOS RESERVADOS.</p>
      </footer>
    </div>
  );
}
