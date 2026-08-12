import '../info.css';
import Link from 'next/link';

export default function RankingPage() {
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

        <div className="info-eyebrow">🏆 Rankings</div>
        <h1 className="info-title">
          Hall dos <span className="info-gradient">Magos Arcanos</span>
        </h1>
        <p className="info-lead">
          Os aventureiros mais experientes do reino: complete missões, ganhe XP
          e escale o topo do ranking.
        </p>

        <div className="info-ranking">
          <table>
            <thead>
              <tr>
                <th>Posição</th>
                <th>Herói</th>
                <th>Nível</th>
                <th>XP Total</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><span className="rank-medal">🥇</span> 1º</td>
                <td className="rank-hero"><span>⚔</span> SyntaxSamurai</td>
                <td>Nível 47</td>
                <td className="rank-xp">9.800 XP</td>
              </tr>
              <tr>
                <td><span className="rank-medal">🥈</span> 2º</td>
                <td className="rank-hero"><span>🧙</span> CodeMageBR</td>
                <td>Nível 42</td>
                <td className="rank-xp">8.450 XP</td>
              </tr>
              <tr>
                <td><span className="rank-medal">🥉</span> 3º</td>
                <td className="rank-hero"><span>🛡</span> PixelKnight</td>
                <td>Nível 39</td>
                <td className="rank-xp">7.900 XP</td>
              </tr>
              <tr>
                <td>4º</td>
                <td className="rank-hero"><span>⚡</span> DevGoblin</td>
                <td>Nível 33</td>
                <td className="rank-xp">6.120 XP</td>
              </tr>
              <tr>
                <td>5º</td>
                <td className="rank-hero"><span>🐉</span> NullPointerHero</td>
                <td>Nível 28</td>
                <td className="rank-xp">5.340 XP</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="info-cta-group">
          <Link href="/login" className="info-btn-primary-lg">⚡ Entrar para Competir</Link>
        </div>
      </main>

      <footer className="info-footer">
        <p>© 2026 PROGRAMMER&apos;S QUEST. TODOS OS DIREITOS RESERVADOS.</p>
      </footer>
    </div>
  );
}
