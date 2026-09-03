"use client";
import "../primeiro-codigo/primeiro-codigo.css";
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function JSPrimeiroCodigo() {
  const router = useRouter();
  const [respostaSelecionada, setRespostaSelecionada] = useState(null);

  const handleIrParaDesafio = function() {
    router.push('/trilhas/js-primeiro-desafio');
  };

  const handleVoltarMapa = function() {
    router.push('/trilhas');
  };

  const handleResposta = (indice, correta) => {
    setRespostaSelecionada({ indice, correta });
  };

  return (
    <main className="aula-page">
      <section className="aula-container">
        <header className="aula-header">
          <div>
            <h1>⚡ Primeiro Código JavaScript</h1>
            <p>Aprenda os primeiros conceitos de programação com JavaScript.</p>
          </div>

          <button className="btn-voltar" onClick={handleVoltarMapa}>
            ← Voltar às Trilhas
          </button>
        </header>

        <section className="aula-grid">
          <div className="conteudo">
            <h2>📖 O que é JavaScript?</h2>

            <p>
              JavaScript é a linguagem de programação mais popular do mundo!
              Ela roda diretamente no seu navegador — não precisa instalar nada.
              Sites, jogos, aplicativos: tudo pode ser feito com JavaScript.
            </p>

            <div className="exemplo">
              <h3>Exemplo simples:</h3>

              <pre>{`console.log("Olá, aventureiro!");
let nome = "Maria";
console.log("Bem-vinda, " + nome + "!");`}</pre>
            </div>

            <h2>🧠 Conceito principal</h2>

            <p>
              Em JavaScript, usamos <code>console.log()</code> para mostrar
              mensagens. Diferente do C, não precisamos de <code>#include</code>{" "}
              nem de <code>main()</code> — é mais simples e direto!
            </p>

            <ul>
              <li><strong>console.log()</strong> → mostra uma mensagem no console</li>
              <li><strong>let</strong> / <strong>const</strong> → declara uma variável</li>
              <li><strong>Aspas</strong> → textos ficam entre aspas (&quot; &quot; ou &apos; &apos;)</li>
              <li><strong>Sem compilação</strong> → o código roda instantaneamente!</li>
            </ul>

            <div className="dica-importante">
              <h3>💡 Diferença do C:</h3>
              <p>
                Em C, você precisa de <code>printf()</code>, <code>#include</code>{" "}
                e compilar o programa. Em JavaScript, basta escrever{" "}
                <code>console.log(&quot;mensagem&quot;)</code> e executar!
                Aqui nesta trilha, o código roda <strong>de verdade</strong> no
                seu navegador.
              </p>
            </div>
          </div>

          <aside className="jogo-card">
            <h2>🎮 Desafio da Missão</h2>
            <p>
              Complete o desafio para ganhar XP e liberar a próxima etapa.
            </p>

            <div className="pergunta">
              <h3>Como mostramos uma mensagem no console em JavaScript?</h3>

              <button
                className="opcao"
                onClick={() => handleResposta(0, false)}
                style={respostaSelecionada?.indice === 0 ? {
                  background: 'rgba(255, 50, 50, 0.2)',
                  borderColor: 'rgba(255, 50, 50, 0.4)'
                } : {}}
              >
                A) printf(&quot;mensagem&quot;)
              </button>
              <button
                className="opcao"
                onClick={() => handleResposta(1, true)}
                style={respostaSelecionada?.indice === 1 ? {
                  background: 'rgba(76, 175, 80, 0.2)',
                  borderColor: 'rgba(76, 175, 80, 0.4)'
                } : {}}
              >
                B) console.log(&quot;mensagem&quot;)
              </button>
              <button
                className="opcao"
                onClick={() => handleResposta(2, false)}
                style={respostaSelecionada?.indice === 2 ? {
                  background: 'rgba(255, 50, 50, 0.2)',
                  borderColor: 'rgba(255, 50, 50, 0.4)'
                } : {}}
              >
                C) echo &quot;mensagem&quot;
              </button>

              {respostaSelecionada && (
                <div style={{
                  marginTop: '12px',
                  padding: '12px 16px',
                  borderRadius: '10px',
                  background: respostaSelecionada.correta
                    ? 'rgba(76, 175, 80, 0.1)'
                    : 'rgba(255, 50, 50, 0.1)',
                  border: `1px solid ${respostaSelecionada.correta
                    ? 'rgba(76, 175, 80, 0.3)'
                    : 'rgba(255, 50, 50, 0.3)'}`,
                  color: respostaSelecionada.correta ? '#4CAF50' : '#ff6666',
                  fontSize: '14px'
                }}>
                  {respostaSelecionada.correta
                    ? '✅ Correto! console.log() é o comando para exibir mensagens no JavaScript.'
                    : '❌ Tente novamente! Lembre-se: em JavaScript usamos console.log().'}
                </div>
              )}
            </div>

            <button className="btn-desafio" onClick={handleIrParaDesafio}>
              ⚔️ Ir para o Desafio Prático
            </button>
          </aside>
        </section>
      </section>
    </main>
  );
}
