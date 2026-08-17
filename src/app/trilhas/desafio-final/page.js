'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Editor from '@monaco-editor/react';
import './desafio-final.css';

export default function DesafioFinal() {
  
  const codigoInicial = `#include <stdio.h>

int main() {
    // 1. Declare uma variável chamada 'soma' do tipo int com valor 0
    
    // 2. Use um loop for para somar os números de 1 a 10
    
    // 3. Use uma condicional para verificar se a soma é maior que 50
    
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
      
      const hasSoma = code.includes('soma');
      const hasLoop = code.includes('for') || code.includes('while');
      const hasIncremento = code.includes('++');
      const hasCondicional = code.includes('if');
      const hasComparacao = code.includes('>') || code.includes('==') || code.includes('>=');
      const hasPrintf = code.includes('printf');

      if (hasInclude && hasMain && hasReturn) {
        const erros = [];
        if (!hasSoma) erros.push('- Falta declarar a variável "soma"');
        if (!hasLoop) erros.push('- Falta um loop (for/while)');
        if (!hasIncremento) erros.push('- Falta o incremento (i++) no loop');
        if (!hasCondicional) erros.push('- Falta uma condicional (if)');
        if (!hasComparacao) erros.push('- Falta uma comparação (>) na condicional');
        if (!hasPrintf) erros.push('- Falta printf() para imprimir');

        if (erros.length === 0) {
          setIsCorrect(true);
          setOutput('👑 VITÓRIA! Você venceu o Desafio Final!\n\n📤 Saída do programa:\nA soma dos números de 1 a 10 é: 55\nA soma é maior que 50!');
        } else {
          setIsCorrect(false);
          setOutput('⚠️ Faltam elementos do desafio:\n\n' + erros.join('\n') + '\n\n💡 Você precisa combinar variáveis, loop e condicional!');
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
    // 1. Declara a variável soma
    int soma = 0;
    
    // 2. Loop para somar os números de 1 a 10
    for (int i = 1; i <= 10; i++) {
        soma = soma + i;
    }
    
    // 3. Condicional para verificar se a soma é maior que 50
    if (soma > 50) {
        printf("A soma dos números de 1 a 10 é: %d\\n", soma);
        printf("A soma é maior que 50!\\n");
    } else {
        printf("A soma é: %d\\n", soma);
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
                <h1>👑 Desafio Final: Boss da Jornada</h1>
                <p>Combine tudo que aprendeu: variáveis, loops e condicionais para derrotar o boss!</p>
              </div>
            </div>
            <div className="header-right">
              <span className="level-badge">🏆 Missão 6/8</span>
            </div>
          </header>

          <div className="desafio-grid">
            <div className="editor-section">
              <div className="editor-header">
                <div className="editor-tabs">
                  <span className="tab active">📝 desafio-final.c</span>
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
                  <pre>{output || '💻 Clique em "Executar" para enfrentar o boss final!'}</pre>
                )}
              </div>

              {showHint && (
                <div className="hint-box">
                  <h4>💡 Dicas para o Desafio Final:</h4>
                  <p>📌 <strong>1. Variável:</strong> <code>int soma = 0;</code></p>
                  <p>📌 <strong>2. Loop:</strong> <code>for (int i = 1; i &lt;= 10; i++)</code></p>
                  <p>📌 <strong>3. Condicional:</strong> <code>if (soma &gt; 50)</code></p>
                  <pre className="hint-code">{`int soma = 0;

for (int i = 1; i <= 10; i++) {
    soma = soma + i;
}

if (soma > 50) {
    printf("A soma é maior que 50!\\n");
}`}</pre>
                  <p className="hint-example">🔑 A soma de 1 a 10 é 55, que é maior que 50.</p>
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
                    🏆 Concluir Jornada
                  </button>
                )}
              </div>

              {isCorrect === true && (
                <div className="success-message">
                  <div className="success-icon">👑</div>
                  <div className="success-text">
                    <h3>Vitória!</h3>
                    <p>Você derrotou o Boss da Jornada combinando todos os conceitos!</p>
                    <p className="success-detail">+500 XP • +250 Mana • 🏆 Conquista: &quot;Herói da Programação&quot;</p>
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
