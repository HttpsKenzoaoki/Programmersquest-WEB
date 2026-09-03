'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Editor from '@monaco-editor/react';
import { runJS } from '@/lib/jsRunner';
import '../primeiro-desafio/primeiro-desafio.css';

export default function JSVariaveisDesafio() {
  const codigoInicial = `// Declare as seguintes variáveis e imprima cada uma:
// 1. Uma variável 'nome' com seu nome (texto)
// 2. Uma variável 'idade' com valor 18 (número)
// 3. Uma constante 'altura' com valor 1.75 (número decimal)

// Imprima cada variável usando console.log:
// console.log("nome: " + nome);
// console.log("idade: " + idade);
// console.log("altura: " + altura);
`;

  const [code, setCode] = useState(codigoInicial);
  const [output, setOutput] = useState('');
  const [isCorrect, setIsCorrect] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const router = useRouter();

  const handleRunCode = async () => {
    setIsLoading(true);
    setOutput('');
    setIsCorrect(null);

    const result = await runJS(code);

    if (result.error) {
      setIsCorrect(false);
      setOutput(`❌ Erro na execução:\n${result.error}`);
    } else {
      const saida = result.output.trim();
      const linhas = saida.toLowerCase();

      const temNome = linhas.includes('nome:') || linhas.includes('nome =');
      const temIdade = linhas.includes('idade:') || linhas.includes('idade =') || linhas.includes('18');
      const temAltura = linhas.includes('altura:') || linhas.includes('altura =') || linhas.includes('1.75');

      if (saida === '') {
        setIsCorrect(false);
        setOutput('⚠️ Nenhuma saída detectada!\n\n💡 Use console.log() para imprimir as variáveis.');
      } else if (temNome && temIdade && temAltura) {
        setIsCorrect(true);
        setOutput(`🎉 PARABÉNS! Você declarou e imprimiu todas as variáveis!\n\n📤 Saída do programa:\n${saida}`);
      } else {
        const erros = [];
        if (!temNome) erros.push('- Falta imprimir a variável "nome"');
        if (!temIdade) erros.push('- Falta imprimir a variável "idade" (valor 18)');
        if (!temAltura) erros.push('- Falta imprimir a variável "altura" (valor 1.75)');

        setIsCorrect(false);
        setOutput(`⚠️ Variáveis incompletas:\n\n${erros.join('\n')}\n\n📤 Sua saída:\n${saida}`);
      }
    }

    setIsLoading(false);
  };

  const handleClearCode = () => {
    setCode(codigoInicial);
    setOutput('');
    setIsCorrect(null);
  };

  const handleCorrigirCodigo = () => {
    setCode(`let nome = "Maria";
let idade = 18;
const altura = 1.75;

console.log("nome: " + nome);
console.log("idade: " + idade);
console.log("altura: " + altura);`);
    setOutput('');
    setIsCorrect(null);
    setShowHint(false);
  };

  return (
    <main className="desafio-page">
      <aside className="sidebar">
        <h1>🧙 Programmer&apos;s Quest</h1>
        <div className="perfil">
          <div className="avatar">⚡</div>
          <div>
            <h2>Trilha JavaScript</h2>
            <p>🌐 Execução Real</p>
          </div>
        </div>
        <nav>
          <a href="/dashboard">🏠 Início</a>
          <a href="/trilhas" className="active">📚 Trilhas</a>
          <a href="/missoes">🗺️ Missões</a>
          <a href="/aprendizado">📖 Aprendizado</a>
          <a href="/ranking">🏆 Ranking</a>
        </nav>
      </aside>

      <section className="content">
        <div className="desafio-container">
          <header className="desafio-header">
            <div className="header-left">
              <button className="btn-back" onClick={() => router.push('/trilhas/js-variaveis')}>
                ← Voltar
              </button>
              <div>
                <h1>📦 Desafio: Variáveis em JavaScript</h1>
                <p>Declare três variáveis de tipos diferentes e imprima seus valores.</p>
              </div>
            </div>
            <div className="header-right">
              <span className="level-badge">⭐ Missão 2/6</span>
            </div>
          </header>

          <div className="desafio-grid">
            <div className="editor-section">
              <div className="editor-header">
                <div className="editor-tabs">
                  <span className="tab active">📝 variaveis.js</span>
                </div>
                <div className="editor-actions">
                  <button className="btn-hint" onClick={() => setShowHint(!showHint)}>💡 Dica</button>
                  <button className="btn-clear" onClick={handleClearCode}>🗑️ Limpar</button>
                </div>
              </div>
              <div className="editor-wrapper">
                <Editor
                  height="400px"
                  defaultLanguage="javascript"
                  value={code}
                  theme="vs-dark"
                  onChange={(value) => setCode(value || '')}
                  loading={<div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', backgroundColor: '#1e1e1e', color: '#ccc' }}>🔄 Carregando editor...</div>}
                  options={{ fontSize: 16, fontFamily: 'Consolas, monospace', minimap: { enabled: false }, scrollBeyondLastLine: false, lineNumbers: 'on', roundedSelection: true, padding: { top: 20 }, automaticLayout: true }}
                />
              </div>
            </div>

            <div className="output-section">
              <div className="output-header">
                <span>📤 Saída</span>
                <div className="output-status">
                  {isCorrect === true && <span className="status-success">✅ Correto!</span>}
                  {isCorrect === false && <span className="status-error">❌ Incorreto</span>}
                  {isCorrect === null && <span className="status-idle">⏳ Aguardando...</span>}
                </div>
              </div>
              <div className={`output-content${isCorrect === true ? ' success' : ''}${isCorrect === false ? ' error' : ''}`}>
                {isLoading ? (
                  <div className="loading"><div className="spinner"></div><p>Executando JavaScript...</p></div>
                ) : (
                  <pre>{output || '💻 Clique em "Executar" para testar suas variáveis JavaScript.'}</pre>
                )}
              </div>

              {showHint && (
                <div className="hint-box">
                  <h4>💡 Dicas sobre Variáveis JS:</h4>
                  <p>📌 <strong>Sintaxe:</strong> <code>let nome = valor;</code> ou <code>const nome = valor;</code></p>
                  <pre className="hint-code">{`let nome = "Maria";
let idade = 18;
const altura = 1.75;

console.log("nome: " + nome);
console.log("idade: " + idade);
console.log("altura: " + altura);`}</pre>
                  <p className="hint-example">🔑 Use <code>let</code> para valores que mudam e <code>const</code> para constantes.</p>
                  <button className="btn-fix" onClick={handleCorrigirCodigo}>✨ Ver solução completa</button>
                </div>
              )}

              <div className="actions">
                <button className="btn-run" onClick={handleRunCode} disabled={isLoading}>
                  {isLoading ? '⏳ Executando...' : '▶️ Executar'}
                </button>
                {isCorrect === true && (
                  <button className="btn-next" onClick={() => router.push('/trilhas/js-loops')}>🚀 Próximo Nível</button>
                )}
              </div>

              {isCorrect === true && (
                <div className="success-message">
                  <div className="success-icon">🎉</div>
                  <div className="success-text">
                    <h3>Parabéns!</h3>
                    <p>Você dominou a declaração e uso de variáveis em JavaScript!</p>
                    <p className="success-detail">+200 XP • 🏆 Desbloqueou: &quot;Mestre das Variáveis JS&quot;</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
