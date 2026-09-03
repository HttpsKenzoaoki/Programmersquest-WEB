'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Editor from '@monaco-editor/react';
import { runJS } from '@/lib/jsRunner';
import '../primeiro-desafio/primeiro-desafio.css';

export default function JSLoopsDesafio() {
  const codigoInicial = `// Use um loop for para imprimir os números de 1 a 5
// Cada número deve aparecer em uma linha separada
// Formato: "Contagem: 1", "Contagem: 2", etc.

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
      const esperado = "Contagem: 1\nContagem: 2\nContagem: 3\nContagem: 4\nContagem: 5";

      if (saida === '') {
        setIsCorrect(false);
        setOutput('⚠️ Nenhuma saída detectada!\n\n💡 Use console.log() dentro do loop para imprimir.');
      } else if (saida === esperado) {
        setIsCorrect(true);
        setOutput(`🎉 PARABÉNS! Seu loop está funcionando perfeitamente!\n\n📤 Saída do programa:\n${saida}`);
      } else {
        // Check if output has numbers 1-5 in any format
        const tem1a5 = ['1', '2', '3', '4', '5'].every(n => saida.includes(n));
        if (tem1a5) {
          setIsCorrect(true);
          setOutput(`🎉 PARABÉNS! Seu loop imprimiu os números corretamente!\n\n📤 Saída do programa:\n${saida}`);
        } else {
          setIsCorrect(false);
          setOutput(`⚠️ A saída não está completa.\n\n📤 Esperado:\n${esperado}\n\n📤 Sua saída:\n${saida}`);
        }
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
    setCode(`for (let i = 1; i <= 5; i++) {
    console.log("Contagem: " + i);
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
              <button className="btn-back" onClick={() => router.push('/trilhas/js-loops')}>← Voltar</button>
              <div>
                <h1>🔄 Desafio: Loops em JavaScript</h1>
                <p>Use um loop <strong>for</strong> para imprimir os números de 1 a 5.</p>
              </div>
            </div>
            <div className="header-right">
              <span className="level-badge">⭐ Missão 3/6</span>
            </div>
          </header>

          <div className="desafio-grid">
            <div className="editor-section">
              <div className="editor-header">
                <div className="editor-tabs"><span className="tab active">📝 loops.js</span></div>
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
                  <pre>{output || '💻 Clique em "Executar" para testar seu loop JavaScript.'}</pre>
                )}
              </div>

              {showHint && (
                <div className="hint-box">
                  <h4>💡 Dicas sobre Loops JS:</h4>
                  <p>📌 <strong>Sintaxe do for:</strong> <code>{'for (let i = início; condição; incremento)'}</code></p>
                  <pre className="hint-code">{`for (let i = 1; i <= 5; i++) {
    console.log("Contagem: " + i);
}`}</pre>
                  <p className="hint-example">🔑 Use <code>let</code> para declarar o contador e <code>i++</code> para incrementar.</p>
                  <button className="btn-fix" onClick={handleCorrigirCodigo}>✨ Ver solução completa</button>
                </div>
              )}

              <div className="actions">
                <button className="btn-run" onClick={handleRunCode} disabled={isLoading}>
                  {isLoading ? '⏳ Executando...' : '▶️ Executar'}
                </button>
                {isCorrect === true && (
                  <button className="btn-next" onClick={() => router.push('/trilhas/js-condicionais')}>🚀 Próximo Nível</button>
                )}
              </div>

              {isCorrect === true && (
                <div className="success-message">
                  <div className="success-icon">🎉</div>
                  <div className="success-text">
                    <h3>Parabéns!</h3>
                    <p>Você dominou os loops em JavaScript!</p>
                    <p className="success-detail">+200 XP • 🏆 Desbloqueou: &quot;Mestre dos Loops JS&quot;</p>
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
