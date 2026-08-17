"use client";
import "./loops.css";
import { useRouter } from 'next/navigation';

export default function Loops() {
  const router = useRouter();

  const handleIrParaDesafio = function() {
    router.push('/trilhas/loops-desafio');
  };

  const handleVoltarMapa = function() {
    router.push('/missoes');
  };

  return (
    <main className="aula-page">
      <section className="aula-container">
        <header className="aula-header">
          <div>
            <h1>🔄 Loops em C</h1>
            <p>Aprenda a repetir tarefas sem escrever o mesmo código várias vezes.</p>
          </div>

          <button className="btn-voltar" onClick={handleVoltarMapa}>
            ← Voltar ao mapa
          </button>
        </header>

        <section className="aula-grid">
          <div className="conteudo">
            <h2>📖 O que são Loops?</h2>

            <p>
              Loops (laços de repetição) são estruturas que permitem executar um bloco
              de código várias vezes. Em vez de copiar e colar o mesmo comando, você
              usa um loop para repetir a ação quantas vezes precisar.
            </p>

            <div className="exemplo">
              <h3>Exemplo em C:</h3>

              <pre>{`#include <stdio.h>

int main() {
    // Loop for: repete 5 vezes
    for (int i = 1; i <= 5; i++) {
        printf("Contagem: %d\\n", i);
    }
    
    return 0;
}`}</pre>
            </div>

            <h2>🧠 Tipos de Loop em C</h2>

            <p>
              A linguagem C tem três estruturas de repetição principais:
            </p>

            <ul>
              <li><strong>for</strong> → ideal quando você sabe quantas vezes repetir</li>
              <li><strong>while</strong> → repete enquanto a condição for verdadeira</li>
              <li><strong>do-while</strong> → executa pelo menos uma vez antes de testar</li>
            </ul>

            <div className="exemplo">
              <pre>{`// Loop for
for (int i = 0; i < 10; i++) {
    printf("%d\\n", i);
}

// Loop while
int contador = 0;
while (contador < 10) {
    printf("%d\\n", contador);
    contador++;
}

// Loop do-while
int numero = 1;
do {
    printf("%d\\n", numero);
    numero++;
} while (numero <= 5);`}</pre>
            </div>

            <div className="dica-importante">
              <h3>💡 Dica importante:</h3>
              <p>
                No loop <code>for</code>, temos três partes: inicialização
                (<code>int i = 0</code>), condição (<code>i &lt; 10</code>) e
                incremento (<code>i++</code>). Se esquecer o incremento, o loop
                pode se tornar infinito!
              </p>
            </div>
          </div>

          <aside className="jogo-card">
            <h2>🎮 Desafio da Missão</h2>
            <p>
              Complete o desafio para ganhar XP e liberar a próxima etapa.
            </p>

            <div className="pergunta">
              <h3>Qual loop é ideal quando você sabe exatamente quantas vezes repetir?</h3>

              <button className="opcao" onClick={function() { alert('✅ Correto! O for é perfeito quando o número de repetições é conhecido.'); }}>
                A) for
              </button>
              <button className="opcao" onClick={function() { alert('❌ Tente novamente! O while é melhor quando a condição de parada depende de um evento.'); }}>
                B) while
              </button>
              <button className="opcao" onClick={function() { alert('❌ Tente novamente! O do-while executa pelo menos uma vez, mas não é o ideal para contagens conhecidas.'); }}>
                C) do-while
              </button>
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
