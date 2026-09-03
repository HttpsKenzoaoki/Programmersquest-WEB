"use client";
import "../primeiro-codigo/primeiro-codigo.css";
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function JSFuncoes() {
  const router = useRouter();
  const [respostaSelecionada, setRespostaSelecionada] = useState(null);

  const handleResposta = (indice, correta) => {
    setRespostaSelecionada({ indice, correta });
  };

  return (
    <main className="aula-page">
      <section className="aula-container">
        <header className="aula-header">
          <div>
            <h1>🧩 Funções em JavaScript</h1>
            <p>Aprenda a organizar seu código em blocos reutilizáveis.</p>
          </div>

          <button className="btn-voltar" onClick={() => router.push('/trilhas')}>
            ← Voltar às Trilhas
          </button>
        </header>

        <section className="aula-grid">
          <div className="conteudo">
            <h2>📖 O que são Funções?</h2>

            <p>
              Funções são blocos de código que realizam uma tarefa específica e podem
              ser reutilizados. Em JavaScript, temos duas formas populares de criá-las.
            </p>

            <div className="exemplo">
              <h3>Função tradicional:</h3>

              <pre>{`function somar(a, b) {
    return a + b;
}

let resultado = somar(5, 3);
console.log("Resultado:", resultado); // 8`}</pre>
            </div>

            <h2>🧠 Arrow Functions (=&gt;)</h2>

            <p>
              JavaScript tem uma sintaxe mais curta chamada arrow function:
            </p>

            <div className="exemplo">
              <pre>{`// Arrow function
const somar = (a, b) => {
    return a + b;
};

// Arrow function curta (1 linha)
const dobrar = (n) => n * 2;

// Sem parâmetros
const saudar = () => console.log("Olá!");

console.log(somar(5, 3));  // 8
console.log(dobrar(4));     // 8
saudar();                   // Olá!`}</pre>
            </div>

            <h2>📋 Partes de uma Função</h2>
            <ul>
              <li><strong>Nome</strong> → como a função será chamada</li>
              <li><strong>Parâmetros</strong> → valores que a função recebe</li>
              <li><strong>Corpo</strong> → o bloco de código executado</li>
              <li><strong>return</strong> → devolve o resultado</li>
            </ul>

            <div className="dica-importante">
              <h3>💡 Diferença do C:</h3>
              <p>
                Em C, você precisa declarar o tipo de retorno (<code>int somar</code>).
                Em JavaScript, basta <code>function somar</code> — o tipo de retorno
                é automático! Além disso, JS tem arrow functions (<code>=&gt;</code>)
                que não existem em C.
              </p>
            </div>
          </div>

          <aside className="jogo-card">
            <h2>🎮 Desafio da Missão</h2>
            <p>Complete o desafio para ganhar XP e liberar a próxima etapa.</p>

            <div className="pergunta">
              <h3>Qual é a sintaxe correta de uma arrow function?</h3>

              <button className="opcao" onClick={() => handleResposta(0, false)}
                style={respostaSelecionada?.indice === 0 ? { background: 'rgba(255, 50, 50, 0.2)', borderColor: 'rgba(255, 50, 50, 0.4)' } : {}}>
                A) function =&gt; somar(a, b)
              </button>
              <button className="opcao" onClick={() => handleResposta(1, true)}
                style={respostaSelecionada?.indice === 1 ? { background: 'rgba(76, 175, 80, 0.2)', borderColor: 'rgba(76, 175, 80, 0.4)' } : {}}>
                B) const somar = (a, b) =&gt; a + b
              </button>
              <button className="opcao" onClick={() => handleResposta(2, false)}
                style={respostaSelecionada?.indice === 2 ? { background: 'rgba(255, 50, 50, 0.2)', borderColor: 'rgba(255, 50, 50, 0.4)' } : {}}>
                C) arrow somar(a, b) =&gt; a + b
              </button>

              {respostaSelecionada && (
                <div style={{
                  marginTop: '12px', padding: '12px 16px', borderRadius: '10px',
                  background: respostaSelecionada.correta ? 'rgba(76, 175, 80, 0.1)' : 'rgba(255, 50, 50, 0.1)',
                  border: `1px solid ${respostaSelecionada.correta ? 'rgba(76, 175, 80, 0.3)' : 'rgba(255, 50, 50, 0.3)'}`,
                  color: respostaSelecionada.correta ? '#4CAF50' : '#ff6666', fontSize: '14px'
                }}>
                  {respostaSelecionada.correta
                    ? '✅ Correto! A sintaxe é const nome = (params) => expressão.'
                    : '❌ Tente novamente! Lembre: const nome = (params) => ...'}
                </div>
              )}
            </div>

            <button className="btn-desafio" onClick={() => router.push('/trilhas/js-funcoes-desafio')}>
              ⚔️ Ir para o Desafio Prático
            </button>
          </aside>
        </section>
      </section>
    </main>
  );
}
