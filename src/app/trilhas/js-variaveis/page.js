"use client";
import "../primeiro-codigo/primeiro-codigo.css";
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function JSVariaveis() {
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
            <h1>📦 Variáveis em JavaScript</h1>
            <p>Aprenda como armazenar e manipular dados com let e const.</p>
          </div>

          <button className="btn-voltar" onClick={() => router.push('/trilhas')}>
            ← Voltar às Trilhas
          </button>
        </header>

        <section className="aula-grid">
          <div className="conteudo">
            <h2>📖 O que são Variáveis?</h2>

            <p>
              Variáveis são espaços na memória onde guardamos dados. Em JavaScript,
              usamos <code>let</code> e <code>const</code> para criá-las — sem
              precisar definir o tipo (como <code>int</code> ou <code>float</code> do C).
            </p>

            <div className="exemplo">
              <h3>Exemplo em JavaScript:</h3>

              <pre>{`let nome = "Maria";
let idade = 25;
const altura = 1.75;
let ativo = true;

console.log("Nome:", nome);
console.log("Idade:", idade);
console.log("Altura:", altura);`}</pre>
            </div>

            <h2>🧠 let vs const</h2>

            <p>
              JavaScript tem duas formas principais de declarar variáveis:
            </p>

            <ul>
              <li><strong>let</strong> → valor pode mudar depois (ex: <code>let pontos = 0; pontos = 10;</code>)</li>
              <li><strong>const</strong> → valor fixo, não muda (ex: <code>const PI = 3.14;</code>)</li>
              <li><strong>Tipos dinâmicos</strong> → JS descobre o tipo sozinho: string, number, boolean</li>
            </ul>

            <div className="exemplo">
              <h3>Template Literals (backticks):</h3>
              <pre>{`let heroi = "Gandalf";
let nivel = 42;

// Forma clássica:
console.log("Herói: " + heroi + ", Nível: " + nivel);

// Template literal (backticks):
console.log(\`Herói: \${heroi}, Nível: \${nivel}\`);`}</pre>
            </div>

            <div className="dica-importante">
              <h3>💡 Diferença do C:</h3>
              <p>
                Em C, você precisa declarar o tipo: <code>int idade = 25;</code>.
                Em JavaScript, basta <code>let idade = 25;</code> — o tipo é
                detectado automaticamente. Além disso, uma mesma variável pode
                guardar texto, número ou booleano!
              </p>
            </div>
          </div>

          <aside className="jogo-card">
            <h2>🎮 Desafio da Missão</h2>
            <p>Complete o desafio para ganhar XP e liberar a próxima etapa.</p>

            <div className="pergunta">
              <h3>Qual a diferença entre let e const em JavaScript?</h3>

              <button className="opcao" onClick={() => handleResposta(0, false)}
                style={respostaSelecionada?.indice === 0 ? { background: 'rgba(255, 50, 50, 0.2)', borderColor: 'rgba(255, 50, 50, 0.4)' } : {}}>
                A) let é para números, const é para texto
              </button>
              <button className="opcao" onClick={() => handleResposta(1, true)}
                style={respostaSelecionada?.indice === 1 ? { background: 'rgba(76, 175, 80, 0.2)', borderColor: 'rgba(76, 175, 80, 0.4)' } : {}}>
                B) let permite reatribuir, const não
              </button>
              <button className="opcao" onClick={() => handleResposta(2, false)}
                style={respostaSelecionada?.indice === 2 ? { background: 'rgba(255, 50, 50, 0.2)', borderColor: 'rgba(255, 50, 50, 0.4)' } : {}}>
                C) const é mais rápido que let
              </button>

              {respostaSelecionada && (
                <div style={{
                  marginTop: '12px', padding: '12px 16px', borderRadius: '10px',
                  background: respostaSelecionada.correta ? 'rgba(76, 175, 80, 0.1)' : 'rgba(255, 50, 50, 0.1)',
                  border: `1px solid ${respostaSelecionada.correta ? 'rgba(76, 175, 80, 0.3)' : 'rgba(255, 50, 50, 0.3)'}`,
                  color: respostaSelecionada.correta ? '#4CAF50' : '#ff6666', fontSize: '14px'
                }}>
                  {respostaSelecionada.correta
                    ? '✅ Correto! let permite alterar o valor, const é constante.'
                    : '❌ Tente novamente! A diferença é sobre reatribuição de valor.'}
                </div>
              )}
            </div>

            <button className="btn-desafio" onClick={() => router.push('/trilhas/js-variaveis-desafio')}>
              ⚔️ Ir para o Desafio Prático
            </button>
          </aside>
        </section>
      </section>
    </main>
  );
}
