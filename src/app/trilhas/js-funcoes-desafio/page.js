'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Editor from '@monaco-editor/react';
import { runJS } from '@/lib/jsRunner';
import '../primeiro-desafio/primeiro-desafio.css';

export default function JSFuncoesDesafio() {
  const codigoInicial = `// Crie uma função chamada 'somar' que receba dois números e retorne a soma
// Depois, chame a função com os valores 5 e 3
// E imprima o resultado: "Resultado: 8"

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

    // First run the student's code to check for errors
    const result = await runJS(code);

    if (result.error) {
      setIsCorrect(false);
      setOutput(`❌ Erro na execução:\n${result.error}`);
      setIsLoading(false);
      return;
    }

    // Then test if the function works correctly
    const testResult = await runJS(code, {
      testCode: `
        if (typeof somar === 'function') {
          const r1 = somar(5, 3);
          const r2 = somar(10, 20);
          const r3 = somar(0, 0);
          console.log("__TEST_R1__" + r1);
          console.log("__TEST_R2__" + r2);
          console.log("__TEST_R3__" + r3);
        } else {
          console.log("__TEST_ERRO__Função 'somar' não encontrada!");
        }
      `
    });

    if (testResult.error) {
      setIsCorrect(false);
      setOutput(`❌ Erro no teste:\n${testResult.error}`);
    } else {
      const saida = testResult.output;
      const temErro = saida.includes('__TEST_ERRO__');

      if (temErro) {
        setIsCorrect(false);
        setOutput(`❌ Função 'somar' não foi encontrada!\n\n💡 Crie a função: function somar(a, b) { return a + b; }\n\n📤 Sua saída:\n${result.output || '(nenhuma saída)'}`);
      } else {
        const r1 = saida.includes('__TEST_R1__8');
        const r2 = saida.includes('__TEST_R2__30');
        const r3 = saida.includes('__TEST_R3__0');

        if (r1 && r2 && r3) {
          setIsCorrect(true);

          // Show student's own output (without test lines)
          const saidaLimpa = result.output.trim();
          setOutput(`🎉 PARABÉNS! Sua função está funcionando perfeitamente!\n\n✅ Testes:\n• somar(5, 3) = 8 ✅\n• somar(10, 20) = 30 ✅\n• somar(0, 0) = 0 ✅${saidaLimpa ? '\n\n📤 Sua saída:\n' + saidaLimpa : ''}`);
        } else {
          const erros = [];
          if (!r1) erros.push('• somar(5, 3) deveria retornar 8');
          if (!r2) erros.push('• somar(10, 20) deveria retornar 30');
          if (!r3) erros.push('• somar(0, 0) deveria retornar 0');

          setIsCorrect(false);
          setOutput(`⚠️ A função existe mas não retorna os valores corretos:\n\n${erros.join('\n')}\n\n💡 Verifique se está usando 'return a + b;'\n\n📤 Sua saída:\n${result.output || '(nenhuma saída)'}`);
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
    setCode(`function somar(a, b) {
    return a + b;
}

let resultado = somar(5, 3);
console.log("Resultado: " + resultado);`);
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
              <button className="btn-back" onClick={() => router.push('/trilhas/js-funcoes')}>← Voltar</button>
              <div>
                <h1>🧩 Desafio: Funções em JavaScript</h1>
                <p>Crie uma função <strong>somar</strong> que some dois números e imprima o resultado.</p>
              </div>
            </div>
            <div className="header-right">
              <span className="level-badge">⭐ Missão 5/6</span>
            </div>
          </header>

          <div className="desafio-grid">
            <div className="editor-section">
              <div className="editor-header">
                <div className="editor-tabs"><span className="tab active">📝 funcoes.js</span></div>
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
                  <pre>{output || '💻 Clique em "Executar" para testar sua função JavaScript.'}</pre>
                )}
              </div>

              {showHint && (
                <div className="hint-box">
                  <h4>💡 Dicas sobre Funções JS:</h4>
                  <p>📌 <strong>Sintaxe:</strong> <code>{'function nome(params) { return valor; }'}</code></p>
                  <pre className="hint-code">{`function somar(a, b) {
    return a + b;
}

let resultado = somar(5, 3);
console.log("Resultado: " + resultado);`}</pre>
                  <p className="hint-example">🔑 Use <code>return</code> para devolver o resultado da soma.</p>
                  <button className="btn-fix" onClick={handleCorrigirCodigo}>✨ Ver solução completa</button>
                </div>
              )}

              <div className="actions">
                <button className="btn-run" onClick={handleRunCode} disabled={isLoading}>
                  {isLoading ? '⏳ Executando...' : '▶️ Executar'}
                </button>
                {isCorrect === true && (
                  <button className="btn-next" onClick={() => router.push('/trilhas/js-desafio-final')}>🚀 Desafio Final</button>
                )}
              </div>

              {isCorrect === true && (
                <div className="success-message">
                  <div className="success-icon">🎉</div>
                  <div className="success-text">
                    <h3>Parabéns!</h3>
                    <p>Você dominou as funções em JavaScript!</p>
                    <p className="success-detail">+200 XP • 🏆 Desbloqueou: &quot;Mestre das Funções JS&quot;</p>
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
