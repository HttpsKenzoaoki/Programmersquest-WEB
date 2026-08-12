import '../info.css';
import Link from 'next/link';

export default function TermosPage() {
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

        <div className="info-eyebrow">📜 Suporte</div>
        <h1 className="info-title">
          Termos de <span className="info-gradient">Uso</span>
        </h1>
        <p className="info-lead">
          O contrato entre o herói e o reino: regras que garantem uma jornada
          justa para todos os aventureiros.
        </p>

        <div className="info-text-block">
          <section>
            <h2>1. Aceitação dos termos</h2>
            <p>
              Ao acessar e usar o Programmer&apos;s Quest, você concorda com estes Termos de Uso.
              O projeto é um Trabalho de Conclusão de Curso (TCC) da ETEC Bento Quirino,
              apresentado na 17ª Bentotec 2026.
            </p>
          </section>
          <section>
            <h2>2. Uso da plataforma</h2>
            <p>
              A plataforma é destinada ao ensino de lógica de programação de forma gamificada.
              O usuário compromete-se a utilizá-la de maneira adequada, sem tentativas de burlar
              missões, rankings ou sistemas de XP.
            </p>
          </section>
          <section>
            <h2>3. Contas</h2>
            <p>
              O usuário é responsável por manter a confidencialidade de suas credenciais de acesso.
              A criação de contas falsas ou o uso indevido da conta de terceiros é proibido.
            </p>
          </section>
          <section>
            <h2>4. Propriedade intelectual</h2>
            <p>
              Todo o conteúdo da plataforma — textos, ilustrações, código e identidade visual —
              pertence à equipe do projeto e à ETEC Bento Quirino, salvo indicação contrária.
            </p>
          </section>
          <section>
            <h2>5. Limitações de responsabilidade</h2>
            <p>
              Sendo um projeto acadêmico, a plataforma é disponibilizada &quot;como está&quot;,
              sem garantias de disponibilidade contínua. A equipe se empenha em manter
              a melhor experiência possível.
            </p>
          </section>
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
