'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Editor from '@monaco-editor/react';
import './loops-desafio.css';

export default function LoopsDesafio() {
  
  const codigoInicial = `#include <stdio.h>

int main() {
    // Use um loop for para imprimir os números de 1 a 5
    
    return 0;
}`;

  const [code, setCode] = useState(codigoInicial);
  const [output, setOutput] = useState('');
  const [isCorrect, setIsCorrect] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const router = useRouter();

  const handleRunCode = () => {
    setIsLoading(true);
    setOutput('');
    setIsCorrect(null);

    setOutput('⏳ Compilando...\n');

    setTimeout(() => {
      const hasMain = code.includes('main');
      const hasInclude = code.includes('#include <stdio.h>');
      const hasReturn = code.includes('return 0');
      
      const hasFor = code.includes('for');
      const hasWhile = code.includes('while');
      const hasPrintf = code.includes('printf');
      const hasIncremento = code.includes('++');
      const hasFormatador = code.includes('%d');

      if (hasInclude && hasMain && hasReturn) {
        if (hasFor || hasWhile) {
          if (hasPrintf && hasIncremento && hasFormatador) {
            setIsCorrect(true);
            setOutput('🎉 PARABÉNS! Seu loop está funcionando perfeitamente!\n\n📤 Saída do programa:\nContagem: 1\nContagem: 2\nContagem: 3\nContagem: 4\nContagem: 5');
          } else {
            let errors = [];
            if (!hasPrintf) errors.push('- Falta printf() para imprimir os números');
            if (!hasIncremento) errors.push('- Falta o incremento (i++) dentro do loop');
            if (!hasFormatador) errors.push('- Falta o %d para imprimir o número');
            
            setOutput('⚠️ Loop encontrado, mas está incompleto!\n\n' + errors.join('\n'));
          }
        } else {
          setIsCorrect(false);
          setOutput('❌ Erros encontrados:\n- Falta um loop (for ou while)\n\n💡 Use: for (int i = 1; i <= 5; i++) { ... }');
        }
      } else {
        const errors = [];
        if (!hasInclude) errors.push('- Falta #include <stdio.h>');
        if (!hasMain) errors.push('- Falta int main()');
        if (!hasReturn) errors.push('- Falta return 0;');
        
        setIsCorrect(false);
        setOutput('❌ Erros no template básico:\n' + errors.join('\n') + '\n\n💡 Use o template:\n#include <stdio.h>\n\nint main() {\n    // Seu código aqui\n    return 0;\n}');
      }
      setIsLoading(false);
    }, 800);
  };

  const handleClearCode = () => {
    setCode(codigoInicial);
    setOutput('');
    setIsCorrect(null);
  };

  const handleShowHint = () => {
    setShowHint(!showHint);
  };

  const handleNextLevel = () => {
    router.push('/missoes');
  };

  const handleCorrigirCodigo = () => {
    const codigoCorrigido = `#include <stdio.h>

int main() {
    // Loop for para imprimir os números de 1 a 5
    for (int i = 1; i <= 5; i++) {
        printf("Contagem: %d\\n", i);
    }
    
    return 0;
}`;
    setCode(codigoCorrigido);
    setOutput('');
    setIsCorrect(null);
    setShowHint(false);
  };

  return (
    <main className="desafio-page">
      <aside className="sidebar">
        <h1>🧙 Programmer&apos;s Quest</h1>

        <div className="perfil">
          <div className="avatar">🧙‍♂️</div>
          <div>
            <h2>Level 14</h2>
            <p>⚡ Mana: 450/500</p>
          </div>
        </div>

        <nav>
          <a href="/dashboard">🏠 Início</a>
          <a href="/missoes" className="active">🗺️ Missões</a>
          <a href="/aprendizado">📖 Aprendizado</a>
          <a href="/inventario">🎒 Inventário</a>
          <a href="/ranking">🏆 Ranking</a>
          <a href="/configuracoes">⚙️ Configurações</a>
        </nav>
      </aside>

      <section className="content">
        <div className="desafio-container">
          <header className="desafio-header">
            <div className="header-left">
              <button className="btn-back" onClick={() => router.push('/missoes')}>
                ← Voltar
              </button>
              <div>
                <h1>🔄 Desafio: Loops em C</h1>
                <p>Use um loop <strong>for</strong> para imprimir os números de 1 a 5 no console.</p>
              </div>
            </div>
            <div className="header-right">
              <span className="level-badge">⭐ Missão 3/8</span>
            </div>
          </header>

          <div className="desafio-grid">
            <div className="editor-section">
              <div className="editor-header">
                <div className="editor-tabs">
                  <span className="tab active">📝 loops.c</span>
                </div>
                <div className="editor-actions">
                  <button className="btn-hint" onClick={handleShowHint}>
                    💡 Dica
                  </button>
                  <button className="btn-clear" onClick={handleClearCode}>
                    🗑️ Limpar
                  </button>
                </div>
              </div>
              <div className="editor-wrapper">
                <Editor
                  height="400px"
                  defaultLanguage="c"
                  value={code}
                  theme="vs-dark"
                  onChange={(value) => setCode(value || '')}
                  loading={
                    <div style={{ 
                      display: 'flex', 
                      justifyContent: 'center', 
                      alignItems: 'center', 
                      height: '100%',
                      backgroundColor: '#1e1e1e',
                      color: '#ccc'
                    }}>
                      🔄 Carregando editor...
                    </div>
                  }
                  options={{
                    fontSize: 16,
                    fontFamily: 'Consolas, monospace',
                    minimap: { enabled: false },
                    scrollBeyondLastLine: false,
                    lineNumbers: 'on',
                    roundedSelection: true,
                    padding: { top: 20 },
                    automaticLayout: true,
                  }}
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
                  <div className="loading">
                    <div className="spinner"></div>
                    <p>Compilando código C...</p>
                  </div>
                ) : (
                  <pre>{output || '💻 Clique em "Executar" para testar seu loop em C.'}</pre>
                )}
              </div>

              {showHint && (
                <div className="hint-box">
                  <h4>💡 Dicas sobre Loops:</h4>
                  <p>📌 <strong>Sintaxe do for:</strong> <code>for (inicialização; condição; incremento)</code></p>
                  <pre className="hint-code">{`for (int i = 1; i <= 5; i++) {
    printf("Contagem: %d\\n", i);
}`}</pre>
                  <p className="hint-example">🔑 Use <code>%d</code> para imprimir inteiros e <code>i++</code> para incrementar.</p>
                  <button className="btn-fix" onClick={handleCorrigirCodigo}>
                    ✨ Ver solução completa
                  </button>
                </div>
              )}

              <div className="actions">
                <button 
                  className="btn-run" 
                  onClick={handleRunCode}
                  disabled={isLoading}
                >
                  {isLoading ? '⏳ Compilando...' : '▶️ Executar'}
                </button>
                {isCorrect === true && (
                  <button className="btn-next" onClick={handleNextLevel}>
                    🚀 Próximo Nível
                  </button>
                )}
              </div>

              {isCorrect === true && (
                <div className="success-message">
                  <div className="success-icon">🎉</div>
                  <div className="success-text">
                    <h3>Parabéns!</h3>
                    <p>Você dominou os loops em C!</p>
                    <p className="success-detail">+200 XP • +100 Mana • 🏆 Desbloqueou: &quot;Mestre dos Loops&quot;</p>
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
