'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Editor from '@monaco-editor/react';
import './funcoes-desafio.css';

export default function FuncoesDesafio() {
  
  const codigoInicial = `#include <stdio.h>

// Crie uma função 'somar' que receba dois inteiros e retorne a soma

int main() {
    // Chame a função somar e imprima o resultado
    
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
      
      const hasFuncao = code.includes('somar');
      const hasParametros = code.includes('int a') && code.includes('int b');
      const hasReturnValor = /return\s+(a|b)/.test(code) || code.includes('return a + b');
      const hasChamada = code.includes('somar(');
      const hasPrintf = code.includes('printf');

      if (hasInclude && hasMain && hasReturn) {
        if (hasFuncao) {
          if (hasParametros && hasReturnValor && hasChamada && hasPrintf) {
            setIsCorrect(true);
            setOutput('🎉 PARABÉNS! Sua função está funcionando perfeitamente!\n\n📤 Saída do programa:\nResultado: 8');
          } else {
            let errors = [];
            if (!hasParametros) errors.push('- Falta declarar os parâmetros (int a, int b)');
            if (!hasReturnValor) errors.push('- Falta o return com o resultado');
            if (!hasChamada) errors.push('- Falta chamar a função somar() no main');
            if (!hasPrintf) errors.push('- Falta printf() para imprimir o resultado');
            
            setOutput('⚠️ Função encontrada, mas está incompleta!\n\n' + errors.join('\n'));
          }
        } else {
          setIsCorrect(false);
          setOutput('❌ Erros encontrados:\n- Falta criar a função "somar"\n\n💡 Use: int somar(int a, int b) { return a + b; }');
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

// Função que soma dois números
int somar(int a, int b) {
    return a + b;
}

int main() {
    // Chama a função e imprime o resultado
    int resultado = somar(5, 3);
    printf("Resultado: %d\\n", resultado);
    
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
                <h1>🧩 Desafio: Funções em C</h1>
                <p>Crie uma função <strong>somar</strong> que some dois números e imprima o resultado.</p>
              </div>
            </div>
            <div className="header-right">
              <span className="level-badge">⭐ Missão 5/8</span>
            </div>
          </header>

          <div className="desafio-grid">
            <div className="editor-section">
              <div className="editor-header">
                <div className="editor-tabs">
                  <span className="tab active">📝 funcoes.c</span>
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
                  <pre>{output || '💻 Clique em "Executar" para testar sua função em C.'}</pre>
                )}
              </div>

              {showHint && (
                <div className="hint-box">
                  <h4>💡 Dicas sobre Funções:</h4>
                  <p>📌 <strong>Sintaxe da função:</strong> <code>{'tipo nome(parametros) { ... }'}</code></p>
                  <pre className="hint-code">{`int somar(int a, int b) {
    return a + b;
}

// No main:
int resultado = somar(5, 3);`}</pre>
                  <p className="hint-example">🔑 Use <code>return</code> para devolver o valor calculado.</p>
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
                    <p>Você dominou as funções em C!</p>
                    <p className="success-detail">+200 XP • +100 Mana • 🏆 Desbloqueou: &quot;Mestre das Funções&quot;</p>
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
