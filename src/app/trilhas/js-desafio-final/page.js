'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Editor from '@monaco-editor/react';
import { runJS } from '@/lib/jsRunner';
import '../primeiro-desafio/primeiro-desafio.css';

export default function JSDesafioFinal() {
  const codigoInicial = `// 🏆 DESAFIO FINAL — Combine tudo que aprendeu!
//
// 1. Declare uma variável 'soma' com valor 0
// 2. Use um loop for para somar os números de 1 a 10
// 3. Use uma condicional para verificar se a soma é maior que 50
//    - Se sim, imprima: "A soma é [valor] e é maior que 50!"
//    - Se não, imprima: "A soma é [valor] e não é maior que 50."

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
      const saidaLower = saida.toLowerCase();

      if (saida === '') {
        setIsCorrect(false);
        setOutput('⚠️ Nenhuma saída detectada!\n\n💡 Use console.log() para imprimir o resultado.');
      } else {
        // Check if output mentions 55 and "maior" (indicating the conditional logic works)
        const tem55 = saida.includes('55');
        const temMaior = saidaLower.includes('maior');
        const temSoma = saidaLower.includes('soma');

        if (tem55 && temMaior) {
          setIsCorrect(true);
          setOutput(`👑 VITÓRIA! Você venceu o Desafio Final!\n\n📤 Saída do programa:\n${saida}\n\n✅ Verificações:\n• Variável soma ✅\n• Loop (1 a 10) → 55 ✅\n• Condicional (> 50) ✅`);
        } else {
          const erros = [];
          if (!tem55) erros.push('• A soma de 1 a 10 deveria ser 55');
          if (!temMaior) erros.push('• Falta verificar se a soma é "maior" que 50');

          setIsCorrect(false);
          setOutput(`⚠️ Faltam elementos do desafio:\n\n${erros.join('\n')}\n\n📤 Sua saída:\n${saida}\n\n💡 Você precisa combinar variável + loop + condicional!`);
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
    setCode(`// 1. Declarando a variável soma
let soma = 0;

// 2. Loop para somar os números de 1 a 10
for (let i = 1; i <= 10; i++) {
    soma = soma + i;
}

// 3. Condicional para verificar se é maior que 50
if (soma > 50) {
    console.log("A soma é " + soma + " e é maior que 50!");
} else {
    console.log("A soma é " + soma + " e não é maior que 50.");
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
          <div className="avatar">👑</div>
          <div>
            <h2>Trilha JavaScript</h2>
            <p>🏆 Desafio Final</p>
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
              <button className="btn-back" onClick={() => router.push('/trilhas/js-funcoes-desafio')}>← Voltar</button>
              <div>
                <h1>👑 Desafio Final: Boss da Jornada JS</h1>
                <p>Combine tudo que aprendeu: variáveis, loops e condicionais para derrotar o boss!</p>
              </div>
            </div>
            <div className="header-right">
              <span className="level-badge">🏆 Missão 6/6</span>
            </div>
          </header>

          <div className="desafio-grid">
            <div className="editor-section">
              <div className="editor-header">
                <div className="editor-tabs"><span className="tab active">📝 desafio-final.js</span></div>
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
                  <pre>{output || '💻 Clique em "Executar" para enfrentar o boss final!'}</pre>
                )}
              </div>

              {showHint && (
                <div className="hint-box">
                  <h4>💡 Dicas para o Desafio Final:</h4>
                  <p>📌 <strong>1. Variável:</strong> <code>let soma = 0;</code></p>
                  <p>📌 <strong>2. Loop:</strong> <code>{'for (let i = 1; i <= 10; i++)'}</code></p>
                  <p>📌 <strong>3. Condicional:</strong> <code>{'if (soma > 50)'}</code></p>
                  <pre className="hint-code">{`let soma = 0;

for (let i = 1; i <= 10; i++) {
    soma = soma + i;
}

if (soma > 50) {
    console.log("A soma é " + soma + " e é maior que 50!");
}`}</pre>
                  <p className="hint-example">🔑 A soma de 1 a 10 é 55, que é maior que 50.</p>
                  <button className="btn-fix" onClick={handleCorrigirCodigo}>✨ Ver solução completa</button>
                </div>
              )}

              <div className="actions">
                <button className="btn-run" onClick={handleRunCode} disabled={isLoading}>
                  {isLoading ? '⏳ Executando...' : '▶️ Executar'}
                </button>
                {isCorrect === true && (
                  <button className="btn-next" onClick={() => router.push('/trilhas')}>🏆 Concluir Jornada</button>
                )}
              </div>

              {isCorrect === true && (
                <div className="success-message">
                  <div className="success-icon">👑</div>
                  <div className="success-text">
                    <h3>Vitória!</h3>
                    <p>Você derrotou o Boss da Jornada JavaScript combinando todos os conceitos!</p>
                    <p className="success-detail">+500 XP • 🏆 Conquista: &quot;Herói do JavaScript&quot;</p>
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
