import '../info.css';
import Link from 'next/link';

export default function FaqPage() {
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

        <div className="info-eyebrow">❓ Suporte</div>
        <h1 className="info-title">
          Perguntas <span className="info-gradient">Frequentes</span>
        </h1>
        <p className="info-lead">
          O grimório do aprendiz: respostas para as dúvidas mais comuns
          da jornada.
        </p>

        <div className="info-text-block">
          <section>
            <h2>O que é o Programmer&apos;s Quest?</h2>
            <p>
              É uma plataforma educacional gamificada com temática de RPG, criada para ensinar
              lógica de programação a iniciantes de forma interativa, prática e motivadora.
            </p>
          </section>
          <section>
            <h2>Preciso saber programar para começar?</h2>
            <p>
              Não! A plataforma foi criada para iniciantes. Você começa no nível de Aprendiz
              e evolui missão por missão, no seu próprio ritmo.
            </p>
          </section>
          <section>
            <h2>Como funcionam XP e níveis?</h2>
            <p>
              Cada lição concluída e desafio resolvido gera Pontos de Experiência.
              Ao acumular XP suficiente, seu herói sobe de nível e desbloqueia novas missões.
            </p>
          </section>
          <section>
            <h2>Quais linguagens são ensinadas?</h2>
            <p>
              A trilha principal é construída em JavaScript, uma das linguagens mais usadas
              no mundo. Os conceitos aprendidos valem para qualquer linguagem.
            </p>
          </section>
          <section>
            <h2>É gratuito?</h2>
            <p>
              Sim. O projeto foi desenvolvido como TCC da ETEC Bento Quirino
              e apresentado na 17ª Bentotec 2026.
            </p>
          </section>
          <section>
            <h2>Funciona no celular?</h2>
            <p>
              Sim! O Programmer&apos;s Quest foi pensado para Web &amp; Mobile,
              com interface responsiva.
            </p>
          </section>
        </div>

        <div className="info-cta-group">
          <Link href="/contato" className="info-btn-secondary">Ainda com dúvidas? Fale conosco</Link>
        </div>
      </main>

      <footer className="info-footer">
        <p>© 2026 PROGRAMMER&apos;S QUEST. TODOS OS DIREITOS RESERVADOS.</p>
      </footer>
    </div>
  );
}
