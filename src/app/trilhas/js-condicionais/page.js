"use client";
import "../primeiro-codigo/primeiro-codigo.css";
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function JSCondicionais() {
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
            <h1>🔀 Condicionais em JavaScript</h1>
            <p>Aprenda a tomar decisões dentro do seu programa.</p>
          </div>

          <button className="btn-voltar" onClick={() => router.push('/trilhas')}>
            ← Voltar às Trilhas
          </button>
        </header>

        <section className="aula-grid">
          <div className="conteudo">
            <h2>📖 O que são Condicionais?</h2>

            <p>
              Condicionais permitem que o programa escolha caminhos diferentes
              dependendo de uma condição. Como um jogo decidindo se o jogador
              venceu ou perdeu!
            </p>

            <div className="exemplo">
              <h3>Exemplo em JavaScript:</h3>

              <pre>{`let nota = 8;

if (nota >= 7) {
    console.log("Aprovado!");
} else {
    console.log("Reprovado!");
}`}</pre>
            </div>

            <h2>🧠 Estruturas de Decisão</h2>

            <ul>
              <li><strong>if</strong> → executa um bloco se a condição for verdadeira</li>
              <li><strong>else if</strong> → testa outra condição caso a anterior falhe</li>
              <li><strong>else</strong> → executa quando nenhuma condição anterior foi verdadeira</li>
              <li><strong>switch</strong> → escolhe entre vários valores</li>
            </ul>

            <div className="exemplo">
              <pre>{`// if / else if / else
let idade = 20;

if (idade < 18) {
    console.log("Menor de idade");
} else if (idade >= 65) {
    console.log("Idoso");
} else {
    console.log("Adulto");
}

// Operador ternário (if curto)
let status = idade >= 18 ? "maior" : "menor";
console.log(status);`}</pre>
            </div>

            <div className="dica-importante">
              <h3>💡 === vs == em JavaScript:</h3>
              <p>
                Use <code>===</code> (igualdade estrita) em vez de <code>==</code>.
                O <code>===</code> compara valor <strong>e tipo</strong>, evitando
                surpresas: <code>5 === &quot;5&quot;</code> é <code>false</code>,
                mas <code>5 == &quot;5&quot;</code> é <code>true</code>!
              </p>
            </div>
          </div>

          <aside className="jogo-card">
            <h2>🎮 Desafio da Missão</h2>
            <p>Complete o desafio para ganhar XP e liberar a próxima etapa.</p>

            <div className="pergunta">
              <h3>Qual operador é recomendado para comparar valores em JavaScript?</h3>

              <button className="opcao" onClick={() => handleResposta(0, false)}
                style={respostaSelecionada?.indice === 0 ? { background: 'rgba(255, 50, 50, 0.2)', borderColor: 'rgba(255, 50, 50, 0.4)' } : {}}>
                A) = (apenas um igual)
              </button>
              <button className="opcao" onClick={() => handleResposta(1, false)}
                style={respostaSelecionada?.indice === 1 ? { background: 'rgba(255, 50, 50, 0.2)', borderColor: 'rgba(255, 50, 50, 0.4)' } : {}}>
                B) == (igualdade fraca)
              </button>
              <button className="opcao" onClick={() => handleResposta(2, true)}
                style={respostaSelecionada?.indice === 2 ? { background: 'rgba(76, 175, 80, 0.2)', borderColor: 'rgba(76, 175, 80, 0.4)' } : {}}>
                C) === (igualdade estrita)
              </button>

              {respostaSelecionada && (
                <div style={{
                  marginTop: '12px', padding: '12px 16px', borderRadius: '10px',
                  background: respostaSelecionada.correta ? 'rgba(76, 175, 80, 0.1)' : 'rgba(255, 50, 50, 0.1)',
                  border: `1px solid ${respostaSelecionada.correta ? 'rgba(76, 175, 80, 0.3)' : 'rgba(255, 50, 50, 0.3)'}`,
                  color: respostaSelecionada.correta ? '#4CAF50' : '#ff6666', fontSize: '14px'
                }}>
                  {respostaSelecionada.correta
                    ? '✅ Correto! === compara valor e tipo, evitando bugs!'
                    : '❌ Tente novamente! Em JavaScript, === é a forma mais segura.'}
                </div>
              )}
            </div>

            <button className="btn-desafio" onClick={() => router.push('/trilhas/js-condicionais-desafio')}>
              ⚔️ Ir para o Desafio Prático
            </button>
          </aside>
        </section>
      </section>
    </main>
  );
}
