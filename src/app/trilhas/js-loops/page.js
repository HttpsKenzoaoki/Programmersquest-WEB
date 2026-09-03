"use client";
import "../primeiro-codigo/primeiro-codigo.css";
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function JSLoops() {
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
            <h1>🔄 Loops em JavaScript</h1>
            <p>Aprenda a repetir tarefas sem escrever o mesmo código várias vezes.</p>
          </div>

          <button className="btn-voltar" onClick={() => router.push('/trilhas')}>
            ← Voltar às Trilhas
          </button>
        </header>

        <section className="aula-grid">
          <div className="conteudo">
            <h2>📖 O que são Loops?</h2>

            <p>
              Loops (laços de repetição) executam um bloco de código várias vezes.
              Em vez de repetir <code>console.log</code> 10 vezes, use um loop!
            </p>

            <div className="exemplo">
              <h3>Exemplo em JavaScript:</h3>

              <pre>{`// Loop for: repete 5 vezes
for (let i = 1; i <= 5; i++) {
    console.log("Contagem: " + i);
}`}</pre>
            </div>

            <h2>🧠 Tipos de Loop em JavaScript</h2>

            <ul>
              <li><strong>for</strong> → ideal quando você sabe quantas vezes repetir</li>
              <li><strong>while</strong> → repete enquanto a condição for verdadeira</li>
              <li><strong>for...of</strong> → percorre elementos de um array</li>
            </ul>

            <div className="exemplo">
              <pre>{`// Loop for
for (let i = 0; i < 10; i++) {
    console.log(i);
}

// Loop while
let contador = 0;
while (contador < 10) {
    console.log(contador);
    contador++;
}

// Loop for...of (arrays)
let frutas = ["maçã", "banana", "uva"];
for (let fruta of frutas) {
    console.log(fruta);
}`}</pre>
            </div>

            <div className="dica-importante">
              <h3>💡 Diferença do C:</h3>
              <p>
                O <code>for</code> é quase igual ao C! A diferença é que usamos{" "}
                <code>let</code> em vez de <code>int</code>. E o JavaScript tem
                o <code>for...of</code> para percorrer arrays, que não existe em C.
              </p>
            </div>
          </div>

          <aside className="jogo-card">
            <h2>🎮 Desafio da Missão</h2>
            <p>Complete o desafio para ganhar XP e liberar a próxima etapa.</p>

            <div className="pergunta">
              <h3>Qual loop é ideal quando você sabe exatamente quantas vezes repetir?</h3>

              <button className="opcao" onClick={() => handleResposta(0, true)}
                style={respostaSelecionada?.indice === 0 ? { background: 'rgba(76, 175, 80, 0.2)', borderColor: 'rgba(76, 175, 80, 0.4)' } : {}}>
                A) for
              </button>
              <button className="opcao" onClick={() => handleResposta(1, false)}
                style={respostaSelecionada?.indice === 1 ? { background: 'rgba(255, 50, 50, 0.2)', borderColor: 'rgba(255, 50, 50, 0.4)' } : {}}>
                B) while
              </button>
              <button className="opcao" onClick={() => handleResposta(2, false)}
                style={respostaSelecionada?.indice === 2 ? { background: 'rgba(255, 50, 50, 0.2)', borderColor: 'rgba(255, 50, 50, 0.4)' } : {}}>
                C) for...of
              </button>

              {respostaSelecionada && (
                <div style={{
                  marginTop: '12px', padding: '12px 16px', borderRadius: '10px',
                  background: respostaSelecionada.correta ? 'rgba(76, 175, 80, 0.1)' : 'rgba(255, 50, 50, 0.1)',
                  border: `1px solid ${respostaSelecionada.correta ? 'rgba(76, 175, 80, 0.3)' : 'rgba(255, 50, 50, 0.3)'}`,
                  color: respostaSelecionada.correta ? '#4CAF50' : '#ff6666', fontSize: '14px'
                }}>
                  {respostaSelecionada.correta
                    ? '✅ Correto! O for é perfeito quando o número de repetições é conhecido.'
                    : '❌ Tente novamente! O for é o melhor para contagens conhecidas.'}
                </div>
              )}
            </div>

            <button className="btn-desafio" onClick={() => router.push('/trilhas/js-loops-desafio')}>
              ⚔️ Ir para o Desafio Prático
            </button>
          </aside>
        </section>
      </section>
    </main>
  );
}
