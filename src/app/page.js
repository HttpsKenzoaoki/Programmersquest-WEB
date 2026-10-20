"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePerfil } from '../context/PerfilContext';
import './page.css';

export default function ArcanePage() {
  const { perfil } = usePerfil();

  return (
    <div className="arcane-container">

      <header className="arcane-navbar">
        <div className="navbar-content">

          <Link href="/" className="navbar-brand" aria-label="Programmers Quest - Início">
            <div className="brand-icon">
              <span className="icon-spark">✦</span>
            </div>
            <span className="brand-name">Programmers Quest</span>
          </Link>

          <nav className="navbar-links">
            <a href="#inicio" className="nav-link active">Início</a>
            <Link href="/guildas" className="nav-link">Guildas</Link>
            <Link href="/eventos" className="nav-link">Eventos</Link>
            <Link href="/contato" className="nav-link">Contato</Link>
          </nav>

          <div className="navbar-actions">
            {perfil ? (
              <Link href="/dashboard" className="link-cadastro">
                🧙‍♂️ Meu Dashboard ({perfil.nome})
              </Link>
            ) : (
              <>
                <Link href="/login" className="link-login">Login</Link>
                <Link href="/cadastro" className="link-cadastro">Cadastro</Link>
              </>
            )}
          </div>
        </div>
      </header>

      <section className="hero-section" id="inicio">

        <div className="glow-ambient purple-glow"></div>
        <div className="glow-ambient pink-glow"></div>

        <div className="ghost-wrapper">
          <div className="ghost-neon-backdrop"></div>
          <Image
            src="/Mago.webp"
            alt="Mago Arcane Coder"
            className="ghost-avatar-floating"
            width={559}
            height={559}
            priority
          />
        </div>

        <div className="hero-eyebrow">🏆 TCC — ETEC Bento Quirino 2026</div>

        <h1 className="hero-title">
          Transforme Código em <span className="text-magic-gradient">Magia</span>
        </h1>

        <p className="hero-subtitle">
          Embarque em uma jornada épica onde aprender a programar é a sua maior aventura.
          Derrote bugs, colete artefatos raros e torne-se o Mago Arcano do desenvolvimento moderno.
        </p>

        <div className="hero-badges">
          <span className="badge purple">⚔ RPG Educacional</span>
          <span className="badge pink">🎮 Gamificação</span>
          <span className="badge">🧠 Lógica de Programação</span>
          <span className="badge">📱 Web &amp; Mobile</span>
        </div>

        <div className="hero-cta-group">
          <Link href={perfil ? "/dashboard" : "/login"} className="btn-primary-lg">
            <span className="btn-icon">⚡</span> {perfil ? "Continuar Jornada" : "Inicie Sua Jornada"}
          </Link>
          <Link href="/missoes" className="btn-secondary-lg">
            Conhecer o Mapa
          </Link>
        </div>

        <div className="scroll-hint">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
            <path d="M8 3v10M4 9l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          SCROLL
        </div>
      </section>

      <div className="divider"></div>

      <section id="objetivo">
        <div className="section-inner">
          <div className="section-eyebrow">⚡ Objetivo</div>
          <h2>Por que criamos o<br />Programmer&apos;s Quest?</h2>
          <p className="lead">
            Ensinar fundamentos de programação de maneira lúdica e interativa, facilitando a
            compreensão de conceitos como variáveis, estruturas de controle, lógica e algoritmos —
            e reduzir a evasão em cursos de tecnologia.
          </p>
          <div className="pillars">
            <div className="pillar">
              <span className="pillar-icon">🗺</span>
              <h3>Missões</h3>
              <p>Cada conceito de programação vira uma quest. O aluno avança completando desafios progressivos.</p>
            </div>
            <div className="pillar">
              <span className="pillar-icon">⚡</span>
              <h3>XP &amp; Níveis</h3>
              <p>Cada exercício concluído gera experiência. O progresso é visível, tangível e motivador.</p>
            </div>
            <div className="pillar">
              <span className="pillar-icon">💬</span>
              <h3>Feedback Imediato</h3>
              <p>O aluno sabe na hora se acertou ou errou — e por quê. Sem ficar perdido sem resposta.</p>
            </div>
            <div className="pillar">
              <span className="pillar-icon">🏆</span>
              <h3>Recompensas</h3>
              <p>Badges, conquistas e streaks mantêm o aluno engajado e com vontade de continuar.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="divider"></div>

      <section id="justificativa">
        <div className="section-inner">
          <div className="section-eyebrow">📋 Justificativa</div>
          <h2>O problema que<br />estamos resolvendo</h2>
          <p className="lead">
            Cursos de programação têm altos índices de evasão. A causa principal não é falta de
            interesse — é a barreira do início: conteúdo abstrato, sem contexto prático e sem retorno visual de progresso.
          </p>
          <div className="stats-row">
            <div className="stat-card">
              <span className="stat-number">Alta</span>
              <span className="stat-label">Evasão em cursos<br />de tecnologia</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">1º</span>
              <span className="stat-label">Ano é o período<br />mais crítico</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">Baixo</span>
              <span className="stat-label">Engajamento com<br />métodos tradicionais</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">RPG</span>
              <span className="stat-label">Como solução<br />pedagógica</span>
            </div>
          </div>
          <div className="just-grid">
            <div className="just-card">
              <h4>Conteúdo abstrato demais</h4>
              <p>Lógica de programação é ensinada de forma teórica e desconectada de aplicações reais, desmotivando iniciantes.</p>
            </div>
            <div className="just-card">
              <h4>Falta de progresso visível</h4>
              <p>O aluno não sabe se está evoluindo. A ausência de feedback visual contribui diretamente para a desistência.</p>
            </div>
            <div className="just-card">
              <h4>Métodos pouco interativos</h4>
              <p>Aulas expositivas tradicionais não engajam a geração atual, acostumada com experiências digitais dinâmicas.</p>
            </div>
            <div className="just-card">
              <h4>Nossa proposta</h4>
              <p>Transformar o aprendizado em uma jornada gamificada, onde cada conceito é uma missão a ser vencida.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="divider"></div>

      <section className="features-grid" id="recursos">

        <div className="feature-card xp-card">
          <div className="card-header">
            <div className="card-icon-box">
              <span>⤊</span>
            </div>
            <div className="card-text-block">
              <h3 className="card-title">XP por Lições</h3>
              <p className="card-description">
                Cada linha de código escrita rende Pontos de Experiência. Veja seu personagem evoluir à medida que domina novas sintaxes e paradigmas.
              </p>
            </div>
            <span className="card-star-icon">★</span>
          </div>

          <div className="xp-progress-wrapper">
            <div className="xp-labels">
              <span className="xp-level">NÍVEL 42: ARCANO JÚNIOR</span>
              <span className="xp-counter">750 / 1000 XP</span>
            </div>
            <div className="xp-bar-track">
              <div className="xp-bar-fill" style={{ width: '75%' }}></div>
            </div>
          </div>
        </div>

        <div className="feature-card skill-card">
          <div className="skill-avatar-container">
            <div className="skill-glow-effect"></div>
            <div className="skill-sphere">
              <span className="skill-icon">📖</span>
            </div>
          </div>
          <h3 className="skill-title">Árvore de Habilidades</h3>
          <p className="skill-description">
            Desbloqueie novos caminhos mágicos: de Invocador de Frontend a Mestre do Backend.
          </p>
        </div>
      </section>

      <div className="divider"></div>

      <section id="como-funciona">
        <div className="section-inner">
          <div className="section-eyebrow">🎮 Como Funciona</div>
          <h2>A jornada do aluno<br />na plataforma</h2>
          <p className="lead">Do zero ao primeiro algoritmo, em missões progressivas com feedback em tempo real.</p>

          <div className="xp-showcase">
            <div className="xp-labels">
              <span>NÍVEL 7: APRENDIZ DE CÓDIGO</span>
              <span>620 / 1000 XP</span>
            </div>
            <div className="xp-track">
              <div className="xp-fill"></div>
            </div>
          </div>

          <div className="steps">
            <div className="step">
              <div className="step-num">I</div>
              <h4>Crie seu Personagem</h4>
              <p>O aluno começa criando seu herói e escolhendo sua trilha de aprendizado.</p>
            </div>
            <div className="step">
              <div className="step-num">II</div>
              <h4>Aceite a Missão</h4>
              <p>Cada conceito — variáveis, loops, condicionais — vira uma quest desbloqueável.</p>
            </div>
            <div className="step">
              <div className="step-num">III</div>
              <h4>Resolva o Desafio</h4>
              <p>Escreva código, responda quizzes e complete exercícios direto na plataforma.</p>
            </div>
            <div className="step">
              <div className="step-num">IV</div>
              <h4>Ganhe XP &amp; Suba de Nível</h4>
              <p>Feedback instantâneo e recompensas a cada desafio concluído.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="divider"></div>

      <section className="quests-section" id="missao">
        <div className="quests-container">

          <div className="code-mockup">
            <div className="mockup-header">
              <span className="dot dot-red"></span>
              <span className="dot dot-yellow"></span>
              <span className="dot dot-green"></span>
            </div>
            <pre className="code-content">
              <code>
                <span className="code-comment">{'// Missão: Ponte API'}</span>{'\n'}
                <span className="code-keyword">const</span> <span className="code-function">summonBridge</span> = <span className="code-keyword">async</span> () =&gt; &#123;{'\n'}
                {'  '}<span className="code-keyword">try</span> &#123;{'\n'}
                {'    '}<span className="code-keyword">await</span> fetch(<span className="code-string">&apos;/api/abismo&apos;</span>);{'\n'}
                {'  '}&#125; <span className="code-keyword">catch</span> (err) &#123;{'\n'}
                {'    '}burnDragon();{'\n'}
                {'  '}&#125;{'\n'}
                &#125;;
              </code>
            </pre>
          </div>

          <div className="quests-info">
            <div className="badge-epic">
              <span>🏆</span> Missão Épica Disponível
            </div>
            <h2 className="quests-title">
              Projetos Reais como <span className="text-underline-wavy">Quests</span>
            </h2>
            <p className="quests-description">
              Esqueça tutoriais chatos. Construa aplicações do mundo real moldadas como missões épicas.
              Resgate o banco de dados do Reino contra dragões de SQL Injection ou construa a Ponte API sobre o Abismo da Depreciação.
            </p>
            <a href="/login" className="quests-link">
              Ver Diário de Missões <span className="arrow-transition">→</span>
            </a>
          </div>

        </div>
      </section>

      <div className="divider"></div>

      <section id="equipe">
        <div className="section-inner">
          <div className="section-eyebrow">👥 Quem Somos</div>
          <h2>A equipe por trás<br />do projeto</h2>
          <p className="lead">Dois estudantes do 3º ano de Desenvolvimento de Sistemas da ETEC Bento Quirino, Campinas.</p>
          <div className="team-grid">
            <div className="member-card">
              <div className="avatar">
                <Image src="/1786392702314.jpg" alt="Kenzo Aoki" fill sizes="88px" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                KA
              </div>
              <p className="member-name">Wiliam Kenzo Aoki Da Silva</p>
              <p className="member-role">⚙ Backend Developer</p>
              <p className="member-desc">
                Responsável pelo backend com NestJS e TypeScript, integração com Firebase
                e infraestrutura de execução de código.
              </p>
            </div>
            <div className="member-card">
              <div className="avatar">
                <Image src="/1765686561736.jpg" alt="Maria Beatriz" fill sizes="88px" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                MB
              </div>
              <p className="member-name">Maria Beatriz Nascimento Alves</p>
              <p className="member-role">🎨 Frontend Developer</p>
              <p className="member-desc">
                Responsável pela interface gamificada com React e Next.js,
                criando a experiência visual do RPG e toda a jornada do aluno.
              </p>
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div className="school-badge">
              🏫 <span><strong>ETEC Bento Quirino</strong> — Desenvolvimento de Sistemas · 3º Ano · Campinas, SP</span>
            </div>
          </div>
        </div>
      </section>

      <div className="divider"></div>

      <section id="tecnologias">
        <div className="section-inner">
          <div className="section-eyebrow">🛠 Stack</div>
          <h2>Tecnologias do projeto</h2>
          <p className="lead" style={{ marginBottom: 36 }}>Tecnologias modernas para garantir escalabilidade, performance e ótima DX.</p>
          <div className="tech-grid">
            <div className="tech-pill"><span>⚛</span>React</div>
            <div className="tech-pill"><span>▲</span>Next.js</div>
            <div className="tech-pill"><span>🦅</span>NestJS</div>
            <div className="tech-pill"><span>🔷</span>TypeScript</div>
            <div className="tech-pill"><span>🔥</span>Firebase</div>
            <div className="tech-pill"><span>🗄</span>Firestore</div>
            <div className="tech-pill"><span>✏</span>Monaco Editor</div>
            <div className="tech-pill"><span>⚙</span>Piston API</div>
          </div>
        </div>
      </section>

      <footer className="arcane-footer">
        <div className="footer-links-grid">
          <div className="footer-brand-col">
            <Link href="/" className="navbar-brand" aria-label="Programmer's Quest - Início">
              <div className="brand-icon">
                <span className="icon-spark">✦</span>
              </div>
              <span className="brand-name">Programmer&apos;s Quest</span>
            </Link>
            <p className="footer-tagline">
              Gamificando o futuro da educação tecnológica. Transforme sua carreira em uma jornada de RPG.
            </p>
          </div>

          <div className="footer-column">
            <h4>Plataforma</h4>
            <ul>
              <li><a href="/login">Missões</a></li>
              <li><a href="/guildas">Guildas</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Comunidade</h4>
            <ul>
              <li><a href="/discord">Discord</a></li>
              <li><a href="/eventos">Eventos</a></li>
              <li><a href="/ranking">Rankings</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Suporte</h4>
            <ul>
              <li><a href="/faq">FAQ</a></li>
              <li><a href="/contato">Contato</a></li>
              <li><a href="/termos">Termos</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 PROGRAMMER&apos;S QUEST. TODOS OS DIREITOS RESERVADOS.</p>
          <div className="footer-policies">
            <a href="/privacidade">PRIVACIDADE</a>
            <a href="/cookies">COOKIES</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
