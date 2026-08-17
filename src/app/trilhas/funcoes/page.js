"use client";
import "./funcoes.css";
import { useRouter } from 'next/navigation';

export default function Funcoes() {
  const router = useRouter();

  const handleIrParaDesafio = function() {
    router.push('/trilhas/funcoes-desafio');
  };

  const handleVoltarMapa = function() {
    router.push('/missoes');
  };

  return (
    <main className="aula-page">
      <section className="aula-container">
        <header className="aula-header">
          <div>
            <h1>🧩 Funções em C</h1>
            <p>Aprenda a organizar seu código em blocos reutilizáveis.</p>
          </div>

          <button className="btn-voltar" onClick={handleVoltarMapa}>
            ← Voltar ao mapa
          </button>
        </header>

        <section className="aula-grid">
          <div className="conteudo">
            <h2>📖 O que são Funções?</h2>

            <p>
              Funções são blocos de código que realizam uma tarefa específica e podem
              ser reutilizados várias vezes. Em vez de escrever a mesma lógica de novo,
              você chama a função sempre que precisar.
            </p>

            <div className="exemplo">
              <h3>Exemplo em C:</h3>

              <pre>{`#include <stdio.h>

// Função que soma dois números
int somar(int a, int b) {
    return a + b;
}

int main() {
    int resultado = somar(5, 3);
    printf("Resultado: %d\\n", resultado);
    
    return 0;
}`}</pre>
            </div>

            <h2>🧠 Partes de uma Função</h2>

            <p>
              Toda função em C é formada por quatro elementos principais:
            </p>

            <ul>
              <li><strong>Tipo de retorno</strong> → o tipo do valor que a função devolve (ex: int, float, void)</li>
              <li><strong>Nome</strong> → como a função será chamada</li>
              <li><strong>Parâmetros</strong> → valores que a função recebe</li>
              <li><strong>Corpo</strong> → o bloco de código executado</li>
            </ul>

            <div className="exemplo">
              <pre>{`// Função sem retorno (void)
void mostrarMensagem() {
    printf("Olá, aventureiro!\\n");
}

// Função com parâmetros e retorno
int multiplicar(int a, int b) {
    return a * b;
}

int main() {
    mostrarMensagem();
    
    int resultado = multiplicar(4, 5);
    printf("Resultado: %d\\n", resultado);
    
    return 0;
}`}</pre>
            </div>

            <div className="dica-importante">
              <h3>💡 Dica importante:</h3>
              <p>
                Use <code>void</code> quando a função não retorna nenhum valor e use
                <code> return</code> para devolver um resultado. A função
                <code> main()</code> é especial: é onde o programa começa a executar.
              </p>
            </div>
          </div>

          <aside className="jogo-card">
            <h2>🎮 Desafio da Missão</h2>
            <p>
              Complete o desafio para ganhar XP e liberar a próxima etapa.
            </p>

            <div className="pergunta">
              <h3>Qual palavra usamos para devolver um valor de uma função?</h3>

              <button className="opcao" onClick={function() { alert('❌ Tente novamente! printf é usado para mostrar mensagens na tela.'); }}>
                A) printf
              </button>
              <button className="opcao" onClick={function() { alert('✅ Correto! Usamos return para devolver um valor de uma função.'); }}>
                B) return
              </button>
              <button className="opcao" onClick={function() { alert('❌ Tente novamente! void indica que a função não retorna nada.'); }}>
                C) void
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
