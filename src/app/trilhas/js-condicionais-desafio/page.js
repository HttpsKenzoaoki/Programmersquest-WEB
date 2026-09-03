'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Editor from '@monaco-editor/react';
import { runJS } from '@/lib/jsRunner';
import '../primeiro-desafio/primeiro-desafio.css';

export default function JSCondicionaisDesafio() {
  const codigoInicial = `let numero = 10;

// Verifique se 'numero' é par ou ímpar
// Se for par, imprima: "O número 10 é par!"
// Se for ímpar, imprima: "O número 10 é ímpar!"
// Dica: use o operador % (resto da divisão)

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
      const saida = result.output.trim().toLowerCase();

      if (result.output.trim() === '') {
        setIsCorrect(false);
        setOutput('⚠️ Nenhuma saída detectada!\n\n💡 Use console.log() para imprimir o resultado da verificação.');
      } else if (saida.includes('par')) {
        setIsCorrect(true);
        setOutput(`🎉 PARABÉNS! Sua condicional está correta!\n\n📤 Saída do programa:\n${result.output.trim()}`);
      } else {
        setIsCorrect(false);
        setOutput(`⚠️ A saída deveria indicar se o número é par ou ímpar.\n\n📤 Sua saída:\n${result.output.trim()}\n\n💡 Use: if (numero % 2 === 0) { ... } else { ... }`);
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
    setCode(`let numero = 10;

if (numero % 2 === 0) {
    console.log("O número " + numero + " é par!");
} else {
    console.log("O número " + numero + " é ímpar!");
}`);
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
              <button className="btn-back" onClick={() => router.push('/trilhas/js-condicionais')}>← Voltar</button>
              <div>
                <h1>🔀 Desafio: Condicionais em JavaScript</h1>
                <p>Verifique se um número é <strong>par</strong> ou <strong>ímpar</strong> usando if/else.</p>
              </div>
            </div>
            <div className="header-right">
              <span className="level-badge">⭐ Missão 4/6</span>
            </div>
          </header>

          <div className="desafio-grid">
            <div className="editor-section">
              <div className="editor-header">
                <div className="editor-tabs"><span className="tab active">📝 condicionais.js</span></div>
                <div className="editor-actions">
                  <button className="btn-hint" onClick={() => setShowHint(!showHint)}>💡 Dica</button>
                  <button className="btn-clear" onClick={handleClearCode}>🗑️ Limpar</button>
                </div>
              </div>
              <div className="editor-wrapper">
                <Editor
                  height="400px" defaultLanguage="javascript" value={code} theme="vs-dark"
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
                  <pre>{output || '💻 Clique em "Executar" para testar sua condicional JavaScript.'}</pre>
                )}
              </div>

              {showHint && (
                <div className="hint-box">
                  <h4>💡 Dicas sobre Condicionais JS:</h4>
                  <p>📌 <strong>Par ou ímpar:</strong> <code>numero % 2 === 0</code> → é par!</p>
                  <pre className="hint-code">{`if (numero % 2 === 0) {
    console.log("O número " + numero + " é par!");
} else {
    console.log("O número " + numero + " é ímpar!");
}`}</pre>
                  <p className="hint-example">🔑 Use <code>%</code> para o resto da divisão e <code>===</code> para comparar.</p>
                  <button className="btn-fix" onClick={handleCorrigirCodigo}>✨ Ver solução completa</button>
                </div>
              )}

              <div className="actions">
                <button className="btn-run" onClick={handleRunCode} disabled={isLoading}>
                  {isLoading ? '⏳ Executando...' : '▶️ Executar'}
                </button>
                {isCorrect === true && (
                  <button className="btn-next" onClick={() => router.push('/trilhas/js-funcoes')}>🚀 Próximo Nível</button>
                )}
              </div>

              {isCorrect === true && (
                <div className="success-message">
                  <div className="success-icon">🎉</div>
                  <div className="success-text">
                    <h3>Parabéns!</h3>
                    <p>Você dominou as condicionais em JavaScript!</p>
                    <p className="success-detail">+200 XP • 🏆 Desbloqueou: &quot;Mestre das Decisões JS&quot;</p>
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
