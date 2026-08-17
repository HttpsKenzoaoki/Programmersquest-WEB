"use client";
import "./condicionais.css";
import { useRouter } from 'next/navigation';

export default function Condicionais() {
  const router = useRouter();

  const handleIrParaDesafio = function() {
    router.push('/trilhas/condicionais-desafio');
  };

  const handleVoltarMapa = function() {
    router.push('/missoes');
  };

  return (
    <main className="aula-page">
      <section className="aula-container">
        <header className="aula-header">
          <div>
            <h1>🔀 Condicionais em C</h1>
            <p>Aprenda a tomar decisões dentro do seu programa.</p>
          </div>

          <button className="btn-voltar" onClick={handleVoltarMapa}>
            ← Voltar ao mapa
          </button>
        </header>

        <section className="aula-grid">
          <div className="conteudo">
            <h2>📖 O que são Condicionais?</h2>

            <p>
              Estruturas condicionais permitem que o programa escolha um caminho
              diferente dependendo de uma condição. É assim que os programas tomam
              decisões, como um jogo decidir se o jogador venceu ou perdeu.
            </p>

            <div className="exemplo">
              <h3>Exemplo em C:</h3>

              <pre>{`#include <stdio.h>

int main() {
    int nota = 8;
    
    if (nota >= 7) {
        printf("Aprovado!\\n");
    } else {
        printf("Reprovado!\\n");
    }
    
    return 0;
}`}</pre>
            </div>

            <h2>🧠 Estruturas de Decisão em C</h2>

            <p>
              A linguagem C oferece três formas principais de tomar decisões:
            </p>

            <ul>
              <li><strong>if</strong> → executa um bloco se a condição for verdadeira</li>
              <li><strong>else if</strong> → testa outra condição caso a anterior falhe</li>
              <li><strong>switch</strong> → escolhe entre vários valores de uma variável</li>
            </ul>

            <div className="exemplo">
              <pre>{`// if / else if / else
int idade = 20;

if (idade < 18) {
    printf("Menor de idade\\n");
} else if (idade >= 65) {
    printf("Idoso\\n");
} else {
    printf("Adulto\\n");
}

// switch
int opcao = 2;

switch (opcao) {
    case 1:
        printf("Atacar\\n");
        break;
    case 2:
        printf("Defender\\n");
        break;
    default:
        printf("Fugir\\n");
}`}</pre>
            </div>

            <div className="dica-importante">
              <h3>💡 Dica importante:</h3>
              <p>
                Use <code>==</code> para comparar se dois valores são iguais e
                <code> !=</code> para diferentes. Cuidado para não confundir
                <code> =</code> (atribuição) com <code>==</code> (comparação)!
              </p>
            </div>
          </div>

          <aside className="jogo-card">
            <h2>🎮 Desafio da Missão</h2>
            <p>
              Complete o desafio para ganhar XP e liberar a próxima etapa.
            </p>

            <div className="pergunta">
              <h3>Qual operador usamos para comparar se dois valores são iguais?</h3>

              <button className="opcao" onClick={function() { alert('❌ Tente novamente! O = simples é usado para atribuir valores.'); }}>
                A) =
              </button>
              <button className="opcao" onClick={function() { alert('✅ Correto! Usamos == para comparar se dois valores são iguais.'); }}>
                B) ==
              </button>
              <button className="opcao" onClick={function() { alert('❌ Tente novamente! O != verifica se os valores são diferentes.'); }}>
                C) !=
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
