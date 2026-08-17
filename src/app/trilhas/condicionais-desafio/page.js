'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Editor from '@monaco-editor/react';
import './condicionais-desafio.css';

export default function CondicionaisDesafio() {
  
  const codigoInicial = `#include <stdio.h>

int main() {
    int numero = 10;
    
    // Verifique se 'numero' é par ou ímpar e imprima o resultado
    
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
      
      const hasIf = code.includes('if');
      const hasElse = code.includes('else');
      const hasModulo = code.includes('%');
      const hasComparacao = code.includes('==');
      const hasPrintf = code.includes('printf');

      if (hasInclude && hasMain && hasReturn) {
        if (hasIf && hasElse) {
          if (hasModulo && hasComparacao && hasPrintf) {
            setIsCorrect(true);
            setOutput('🎉 PARABÉNS! Sua condicional está correta!\n\n📤 Saída do programa:\nO número 10 é par!');
          } else {
            let errors = [];
            if (!hasModulo) errors.push('- Falta usar % para calcular o resto da divisão');
            if (!hasComparacao) errors.push('- Falta a comparação == com zero');
            if (!hasPrintf) errors.push('- Falta printf() para imprimir o resultado');
            
            setOutput('⚠️ Condicional encontrada, mas está incompleta!\n\n' + errors.join('\n'));
          }
        } else {
          let errors = [];
          if (!hasIf) errors.push('- Falta o if');
          if (!hasElse) errors.push('- Falta o else');
          
          setIsCorrect(false);
          setOutput('❌ Erros encontrados:\n' + errors.join('\n') + '\n\n💡 Use: if (numero % 2 == 0) { ... } else { ... }');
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
    int numero = 10;
    
    // Verifica se o número é par ou ímpar
    if (numero % 2 == 0) {
        printf("O número %d é par!\\n", numero);
    } else {
        printf("O número %d é ímpar!\\n", numero);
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
                <h1>🔀 Desafio: Condicionais em C</h1>
                <p>Verifique se um número é <strong>par</strong> ou <strong>ímpar</strong> usando if/else.</p>
              </div>
            </div>
            <div className="header-right">
              <span className="level-badge">⭐ Missão 4/8</span>
            </div>
          </header>

          <div className="desafio-grid">
            <div className="editor-section">
              <div className="editor-header">
                <div className="editor-tabs">
                  <span className="tab active">📝 condicionais.c</span>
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
                  <pre>{output || '💻 Clique em "Executar" para testar sua condicional em C.'}</pre>
                )}
              </div>

              {showHint && (
                <div className="hint-box">
                  <h4>💡 Dicas sobre Condicionais:</h4>
                  <p>📌 <strong>Um número é par se:</strong> <code>numero % 2 == 0</code></p>
                  <pre className="hint-code">{`if (numero % 2 == 0) {
    printf("O número %d é par!\\n", numero);
} else {
    printf("O número %d é ímpar!\\n", numero);
}`}</pre>
                  <p className="hint-example">🔑 Use <code>%</code> para o resto da divisão e <code>==</code> para comparar.</p>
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
                    <p>Você dominou as condicionais em C!</p>
                    <p className="success-detail">+200 XP • +100 Mana • 🏆 Desbloqueou: &quot;Mestre das Decisões&quot;</p>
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
