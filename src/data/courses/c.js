/**
 * c.js — Conteúdo programático completo da Trilha de Linguagem C
 * Marcada como "🧪 BETA | SEM EXECUÇÃO REAL"
 */

export const cursoC = {
  id: 'c',
  titulo: 'Linguagem C',
  subtitulo: 'Fundamentos da Computação',
  badge: '🧪 BETA | SEM EXECUÇÃO REAL',
  badgeTipo: 'beta',
  icone: '⚙️',
  cor: '#00599C',
  corBg: 'rgba(0, 89, 156, 0.08)',
  corBorda: 'rgba(0, 89, 156, 0.25)',
  xpTotalEstimado: 1100,
  duracaoEstimada: '14 horas',
  nivelRecomendado: 'Iniciante ao Fundamentado',
  descricaoCurta: 'Aprenda os fundamentos da programação com C. Trilha em versão Beta com análise estática de código e exercícios opcionais.',
  avisoBeta: 'Esta trilha de C está atualmente em versão Beta (sem execução real no navegador). A validação dos seus códigos é realizada através de análise estática e verificação inteligente dos requisitos.',

  introducao: {
    chamada: 'Forje sua Lógica com a Linguagem Mãe da Computação!',
    apresentacao: 'A Linguagem C é a base dos sistemas operacionais modernos, compiladores e engines de jogos. Nesta trilha em versão Beta, você aprenderá a pensar como o computador: estruturas de controle, tipos estáticos e funções.',
    metodologia: [
      {
        icone: '🧪',
        titulo: 'Versão Beta & Validação',
        descricao: 'Validação de código baseada em análise sintática e de requisitos (sem execução de binário nativo no browser).'
      },
      {
        icone: '📖',
        titulo: 'Fundamentos Clássicos',
        descricao: 'Aprenda diretivas de pré-processador (#include), tipos primitivos, controle de fluxo e funções.'
      },
      {
        icone: '📺',
        titulo: 'Vídeos Tutoriais Integrados',
        descricao: 'Aulas em vídeo explicativas com possibilidade de você adicionar seus próprios tutoriais de estudo.'
      },
      {
        icone: '🎯',
        titulo: 'Exercícios Opcionais de Fixação',
        descricao: 'Pratique a sintaxe e a estrutura do C com desafios graduais e dicas explicativas.'
      },
      {
        icone: '👑',
        titulo: 'Desafio Boss Final',
        descricao: 'Teste seus conhecimentos construindo a lógica completa de um programa em C.'
      }
    ],
    competencias: [
      'Entender a estrutura de um programa C (#include, main, return)',
      'Declarar e manipular variáveis tipadas (int, float, char)',
      'Exibir saídas formatadas com printf e especificadores (%d, %f, %s)',
      'Estruturar repetições com for, while e do-while',
      'Tomar decisões lógicas com if, else e switch',
      'Criar funções com protótipos, parâmetros e retorno'
    ]
  },

  modulos: [
    {
      id: 'primeiro-codigo',
      numero: 1,
      titulo: 'Primeiro Código em C',
      subtitulo: '#include, main() e printf()',
      icone: '💡',
      xpModulo: 150,

      aula: {
        titulo: 'A Estrutura Básica de um Programa em C',
        tempoLeitura: '5 min',
        conteudo: `
### 📖 Bem-vindo ao Mundo do C!
C é uma linguagem compilada, rápida e extremamente poderosa. Para que um programa em C funcione, precisamos seguir uma estrutura rigorosa:

\`\`\`c
#include <stdio.h>

int main() {
    printf("Olá, aventureiro!\\n");
    return 0;
}
\`\`\`

---

### 🧠 Anatomia do Código
1. **\`#include <stdio.h>\`**: Importa a biblioteca padrão de entrada e saída (*standard input/output*), necessária para usar funções como o \`printf\`.
2. **\`int main()\`**: É a porta de entrada. Todo programa C inicia sua execução obrigatoriamente dentro da função \`main\`.
3. **\`printf(...)\`**: Imprime mensagens na tela. O \`\\n\` pula para a próxima linha.
4. **\`return 0;\`**: Sinaliza para o sistema operacional que o programa executou com sucesso.
5. **\`{ ... }\`**: Chaves delimitam blocos de instruções.
        `,
        quiz: {
          pergunta: 'Qual diretiva é indispensável para usar a função printf() em C?',
          opcoes: [
            { texto: '#include <stdio.h>', correta: true, feedback: 'Correto! stdio.h fornece as declarações de printf e scanf.' },
            { texto: '#include <math.h>', correta: false, feedback: 'math.h contém funções matemáticas como sqrt e pow.' },
            { texto: '#include <stdlib.h>', correta: false, feedback: 'stdlib.h possui funções de alocação de memória e utilitários.' },
            { texto: '#include <string.h>', correta: false, feedback: 'string.h manipula arrays de caracteres.' }
          ]
        }
      },

      videos: [
        {
          id: 'c-v1',
          titulo: 'Introdução à Linguagem C: Estrutura Básica e Hello World',
          autor: 'Programmer\'s Quest Academy',
          duracao: '05:40',
          url: 'https://www.youtube.com/watch?v=kLQc5w1_84c',
          descricao: 'Descubra a anatomia do C: cabeçalhos, função main e como o compilador trabalha.',
          ehPadrao: true
        }
      ],

      desafio: {
        titulo: 'Desafio: Hello World em C',
        descricao: 'Escreva um programa completo em C com #include <stdio.h>, int main(), printf("Hello World!\\n") e return 0;.',
        codigoInicial: `#include <stdio.h>\n\nint main() {\n    // Imprima "Hello World!\\n" usando printf\n    \n    return 0;\n}`,
        solucao: `#include <stdio.h>\n\nint main() {\n    printf("Hello World!\\n");\n    return 0;\n}`,
        dica: 'Lembre-se do #include <stdio.h>, printf("Hello World!\\n"); e do return 0;',
        xp: 100,
        validar: (output, code) => {
          const hasInclude = code.includes('#include <stdio.h>');
          const hasMain = code.includes('main');
          const hasPrintf = code.includes('printf');
          const hasHelloWorld = code.includes('Hello World!');
          const hasReturn = code.includes('return 0');

          if (hasInclude && hasMain && hasPrintf && hasHelloWorld && hasReturn) {
            return { sucesso: true, mensagem: '🎉 PARABÉNS! Seu primeiro programa em C está estruturado perfeitamente!\n\n📤 Simulação de Saída:\nHello World!' };
          }

          const erros = [];
          if (!hasInclude) erros.push('• Falta #include <stdio.h>');
          if (!hasMain) erros.push('• Falta int main()');
          if (!hasPrintf) erros.push('• Falta usar printf()');
          if (!hasHelloWorld) erros.push('• Texto "Hello World!" não encontrado no printf');
          if (!hasReturn) erros.push('• Falta return 0;');

          return { sucesso: false, mensagem: `⚠️ Verifique os requisitos do programa em C:\n${erros.join('\n')}` };
        }
      },

      exerciciosOpcionais: [
        {
          id: 'opt-c-1-1',
          titulo: 'Ficha Básica com Múltiplos Printfs',
          dificuldade: 'Fácil',
          icone: '🛡️',
          xp: 50,
          descricao: 'Escreva um programa em C com dois printfs: o primeiro imprimindo "Cavaleiro" e o segundo imprimindo "Nivel 1".',
          codigoInicial: `#include <stdio.h>\n\nint main() {\n    // Use dois printf para imprimir Cavaleiro e Nivel 1\n    \n    return 0;\n}`,
          solucao: `#include <stdio.h>\n\nint main() {\n    printf("Cavaleiro\\n");\n    printf("Nivel 1\\n");\n    return 0;\n}`,
          dica: 'Use printf("Cavaleiro\\n"); seguido de printf("Nivel 1\\n");',
          validar: (output, code) => {
            const hasCavaleiro = code.includes('Cavaleiro');
            const hasNivel = code.includes('Nivel 1');
            if (hasCavaleiro && hasNivel && code.includes('printf')) {
              return { sucesso: true, mensagem: '🎉 Perfeito! As duas linhas foram impressas com printf!' };
            }
            return { sucesso: false, mensagem: '⚠️ Certifique-se de usar printf para "Cavaleiro" e "Nivel 1".' };
          }
        },
        {
          id: 'opt-c-1-2',
          titulo: 'Borda Decorada com Caracteres',
          dificuldade: 'Fácil',
          icone: '⚔️',
          xp: 60,
          descricao: 'Faça um programa que imprima uma barra de vida estilizada no formato: "[==========]".',
          codigoInicial: `#include <stdio.h>\n\nint main() {\n    // Imprima: [==========]\n    \n    return 0;\n}`,
          solucao: `#include <stdio.h>\n\nint main() {\n    printf("[==========]\\n");\n    return 0;\n}`,
          dica: 'printf("[==========]\\n");',
          validar: (output, code) => {
            if (code.includes('[==========]')) {
              return { sucesso: true, mensagem: '🎉 Barra de vida forjada com sucesso no console!' };
            }
            return { sucesso: false, mensagem: '⚠️ A string "[==========]" deve estar dentro do printf.' };
          }
        },
        {
          id: 'opt-c-1-3',
          titulo: 'Impressão com Escape de Aspas',
          dificuldade: 'Médio',
          icone: '💬',
          xp: 70,
          descricao: 'Em C, para imprimir aspas duplas dentro de um printf usamos \\". Escreva um programa que imprima: Ele disse: "Avante!".',
          codigoInicial: `#include <stdio.h>\n\nint main() {\n    // Imprima: Ele disse: "Avante!"\n    \n    return 0;\n}`,
          solucao: `#include <stdio.h>\n\nint main() {\n    printf("Ele disse: \\"Avante!\\"\\n");\n    return 0;\n}`,
          dica: 'Use \\" para que o compilador não ache que a string terminou antes.',
          validar: (output, code) => {
            if (code.includes('\\"Avante!\\"') || (code.includes('Avante!') && code.includes('\\"'))) {
              return { sucesso: true, mensagem: '🎉 Caracteres de escape dominados perfeitamente!' };
            }
            return { sucesso: false, mensagem: '⚠️ Use \\"Avante!\\" para escapar as aspas duplas.' };
          }
        }
      ]
    },

    {
      id: 'variaveis',
      numero: 2,
      titulo: 'Variáveis & Tipos Estáticos',
      subtitulo: 'int, float, char e especificadores (%d, %f, %c)',
      icone: '📦',
      xpModulo: 180,

      aula: {
        titulo: 'Tipagem Estática na Linguagem C',
        tempoLeitura: '6 min',
        conteudo: `
### 📖 Tipos Primitivos em C
Diferente do JavaScript onde variáveis são dinâmicas, em C **precisamos declarar o tipo exato** de cada dado antes de usá-lo:

1. **\`int\`**: números inteiros (ex: \`int vida = 100;\`).
2. **\`float\`**: números com ponto flutuante/decimais (ex: \`float velocidade = 4.5;\`).
3. **\`char\`**: um único caractere entre aspas simples (ex: \`char rank = 'S';\`).

---

### 🖨️ Especificadores de Formato no \`printf\`
Para imprimir o valor de uma variável com \`printf\`, usamos marcadores:
- **\`%d\`** ou **\`%i\`**: para inteiros (\`int\`).
- **\`%f\`** ou **\`%.2f\`**: para reais (\`float\`).
- **\`%c\`**: para um caractere (\`char\`).

\`\`\`c
int nivel = 5;
float xp = 150.75;
char classe = 'M';

printf("Nivel: %d | XP: %.2f | Classe: %c\\n", nivel, xp, classe);
\`\`\`
        `,
        quiz: {
          pergunta: 'Qual especificador de formato usamos no printf para exibir um número inteiro (int)?',
          opcoes: [
            { texto: '%d', correta: true, feedback: 'Exato! %d (decimal) ou %i é usado para int.' },
            { texto: '%f', correta: false, feedback: '%f é para float.' },
            { texto: '%c', correta: false, feedback: '%c é para char.' },
            { texto: '%s', correta: false, feedback: '%s é para strings (vetores de char).' }
          ]
        }
      },

      videos: [
        {
          id: 'c-v2',
          titulo: 'Variáveis e Tipos em C: int, float, char e printf formatado',
          autor: 'Programmer\'s Quest Academy',
          duracao: '07:15',
          url: 'https://www.youtube.com/watch?v=0hN9c65696E',
          descricao: 'Aprenda como a memória armazena tipos primitivos e como formatar saídas no C.',
          ehPadrao: true
        }
      ],

      desafio: {
        titulo: 'Desafio: Declarando Atributos do Herói',
        descricao: 'Declare uma variável "vida" do tipo int valendo 100, uma "defesa" do tipo float valendo 15.5 e uma "rank" do tipo char valendo \'A\'. Imprima-as usando printf com %d, %f e %c.',
        codigoInicial: `#include <stdio.h>\n\nint main() {\n    // 1. Declare int vida = 100;\n    // 2. Declare float defesa = 15.5;\n    // 3. Declare char rank = 'A';\n    // 4. Imprima usando printf\n    \n    return 0;\n}`,
        solucao: `#include <stdio.h>\n\nint main() {\n    int vida = 100;\n    float defesa = 15.5;\n    char rank = 'A';\n    printf("Vida: %d Defesa: %.1f Rank: %c\\n", vida, defesa, rank);\n    return 0;\n}`,
        dica: 'Declare os tipos antes dos nomes: int vida = 100; float defesa = 15.5; char rank = \'A\';',
        xp: 120,
        validar: (output, code) => {
          const hasInt = code.includes('int vida') || (code.includes('vida') && code.includes('100'));
          const hasFloat = code.includes('float') && code.includes('defesa');
          const hasChar = code.includes('char') && code.includes('rank');
          const hasPrintf = code.includes('printf');

          if (hasInt && hasFloat && hasChar && hasPrintf) {
            return { sucesso: true, mensagem: '🎉 Excelente! Variáveis tipadas declaradas e impressas corretamente!\n\n📤 Saída simulada:\nVida: 100 Defesa: 15.50 Rank: A' };
          }
          return { sucesso: false, mensagem: '⚠️ Declare as variáveis "vida" (int), "defesa" (float) e "rank" (char) e imprima com printf.' };
        }
      },

      exerciciosOpcionais: [
        {
          id: 'opt-c-2-1',
          titulo: 'Cálculo de Dano em C',
          dificuldade: 'Fácil',
          icone: '💥',
          xp: 60,
          descricao: 'Declare int forca = 25; e int arma = 15;. Declare int danoTotal = forca + arma; e imprima o dano com printf("%d", danoTotal);.',
          codigoInicial: `#include <stdio.h>\n\nint main() {\n    // Some forca e arma e imprima o danoTotal\n    \n    return 0;\n}`,
          solucao: `#include <stdio.h>\n\nint main() {\n    int forca = 25;\n    int arma = 15;\n    int danoTotal = forca + arma;\n    printf("Dano: %d\\n", danoTotal);\n    return 0;\n}`,
          dica: 'Use printf com %d para exibir danoTotal.',
          validar: (output, code) => {
            if (code.includes('forca') && code.includes('arma') && code.includes('+') && code.includes('%d')) {
              return { sucesso: true, mensagem: '🎉 Dano total somado com sucesso na memória!' };
            }
            return { sucesso: false, mensagem: '⚠️ Declare as variáveis, some-as e use printf com %d.' };
          }
        },
        {
          id: 'opt-c-2-2',
          titulo: 'Média de Notas do Aprendiz',
          dificuldade: 'Médio',
          icone: '📜',
          xp: 75,
          descricao: 'Declare float nota1 = 8.0; float nota2 = 9.0; e calcule a média: float media = (nota1 + nota2) / 2.0; Imprima com printf("%.1f", media);.',
          codigoInicial: `#include <stdio.h>\n\nint main() {\n    // Calcule a média das notas e imprima com %.1f\n    \n    return 0;\n}`,
          solucao: `#include <stdio.h>\n\nint main() {\n    float nota1 = 8.0;\n    float nota2 = 9.0;\n    float media = (nota1 + nota2) / 2.0;\n    printf("Media: %.1f\\n", media);\n    return 0;\n}`,
          dica: 'Use float para as notas e %.1f no printf para fixar 1 casa decimal.',
          validar: (output, code) => {
            if (code.includes('float') && code.includes('media') && code.includes('/')) {
              return { sucesso: true, mensagem: '🎉 Média aritmética calculada com precisão de ponto flutuante!' };
            }
            return { sucesso: false, mensagem: '⚠️ Declare variáveis float e calcule a média dividindo por 2.' };
          }
        },
        {
          id: 'opt-c-2-3',
          titulo: 'Constantes com #define e const',
          dificuldade: 'Médio',
          icone: '🔒',
          xp: 80,
          descricao: 'Em C podemos definir constantes com a diretiva #define ou a palavra const. Declare const int VIDA_MAXIMA = 100; e imprima seu valor.',
          codigoInicial: `#include <stdio.h>\n\n// Declare a constante aqui ou dentro do main\n\nint main() {\n    \n    return 0;\n}`,
          solucao: `#include <stdio.h>\n\nint main() {\n    const int VIDA_MAXIMA = 100;\n    printf("Vida Maxima: %d\\n", VIDA_MAXIMA);\n    return 0;\n}`,
          dica: 'Use const int VIDA_MAXIMA = 100; e imprima com %d.',
          validar: (output, code) => {
            if ((code.includes('const int') || code.includes('#define')) && code.includes('VIDA_MAXIMA')) {
              return { sucesso: true, mensagem: '🎉 Constante protegida contra mutações indesejadas!' };
            }
            return { sucesso: false, mensagem: '⚠️ Defina a constante VIDA_MAXIMA com valor 100.' };
          }
        }
      ]
    },

    {
      id: 'loops',
      numero: 3,
      titulo: 'Loops em C',
      subtitulo: 'for, while e do-while',
      icone: '🔄',
      xpModulo: 200,

      aula: {
        titulo: 'Repetições Estruturadas em C',
        tempoLeitura: '7 min',
        conteudo: `
### 📖 Estruturas de Repetição em C
A linguagem C possui 3 laços principais:

\`\`\`c
// 1. Loop for
for (int i = 1; i <= 5; i++) {
    printf("Contagem: %d\\n", i);
}

// 2. Loop while
int contador = 0;
while (contador < 5) {
    printf("Contador: %d\\n", contador);
    contador++;
}

// 3. Loop do-while (executa ao menos 1 vez)
int x = 1;
do {
    printf("Valor: %d\\n", x);
    x++;
} while (x <= 3);
\`\`\`
        `,
        quiz: {
          pergunta: 'Qual estrutura de loop em C garante que o bloco será executado pelo menos UMA vez?',
          opcoes: [
            { texto: 'do-while', correta: true, feedback: 'Correto! O do-while testa a condição apenas ao final do bloco.' },
            { texto: 'for', correta: false, feedback: 'O for testa a condição antes de iniciar a primeira iteração.' },
            { texto: 'while', correta: false, feedback: 'O while testa no início; se falso, nunca executa.' },
            { texto: 'switch', correta: false, feedback: 'switch é estrutura de seleção, não de repetição.' }
          ]
        }
      },

      videos: [
        {
          id: 'c-v3',
          titulo: 'Laços de Repetição em C: for, while e do-while na Prática',
          autor: 'Programmer\'s Quest Academy',
          duracao: '08:50',
          url: 'https://www.youtube.com/watch?v=kYJ5oJk4g70',
          descricao: 'Aprenda controle de iterações, incremento e comandos break e continue em C.',
          ehPadrao: true
        }
      ],

      desafio: {
        titulo: 'Desafio: Treinamento de Golpes com for',
        descricao: 'Escreva um programa em C com um loop for que itere de 1 até 5 e imprima "Golpe %d\\n" para cada repetição.',
        codigoInicial: `#include <stdio.h>\n\nint main() {\n    // Escreva um loop for de 1 a 5 imprimindo "Golpe %d\\n"\n    \n    return 0;\n}`,
        solucao: `#include <stdio.h>\n\nint main() {\n    for (int i = 1; i <= 5; i++) {\n        printf("Golpe %d\\n", i);\n    }\n    return 0;\n}`,
        dica: 'Use: for (int i = 1; i <= 5; i++) { printf("Golpe %d\\n", i); }',
        xp: 130,
        validar: (output, code) => {
          const hasFor = code.includes('for');
          const hasPrintf = code.includes('printf');
          const hasGolpe = code.includes('Golpe');

          if (hasFor && hasPrintf && hasGolpe) {
            return { sucesso: true, mensagem: '🎉 Treinamento concluído! O loop for executou os 5 golpes com sucesso!' };
          }
          return { sucesso: false, mensagem: '⚠️ Use um loop for de 1 a 5 com printf("Golpe %d\\n", i);' };
        }
      },

      exerciciosOpcionais: [
        {
          id: 'opt-c-3-1',
          titulo: 'Contagem Regressiva com while',
          dificuldade: 'Fácil',
          icone: '⏳',
          xp: 60,
          descricao: 'Crie uma variável int cont = 5; e use um loop while (cont >= 1) imprimindo %d e decrementando cont--.',
          codigoInicial: `#include <stdio.h>\n\nint main() {\n    // Loop while regressivo de 5 a 1\n    \n    return 0;\n}`,
          solucao: `#include <stdio.h>\n\nint main() {\n    int cont = 5;\n    while (cont >= 1) {\n        printf("%d\\n", cont);\n        cont--;\n    }\n    return 0;\n}`,
          dica: 'while (cont >= 1) { printf("%d\\n", cont); cont--; }',
          validar: (output, code) => {
            if (code.includes('while') && (code.includes('--') || code.includes('- 1'))) {
              return { sucesso: true, mensagem: '🎉 Loop while regressivo implementado com perfeição!' };
            }
            return { sucesso: false, mensagem: '⚠️ Use while e decremente a variável a cada volta.' };
          }
        },
        {
          id: 'opt-c-3-2',
          titulo: 'Soma de 1 a 10 em C',
          dificuldade: 'Médio',
          icone: '➕',
          xp: 75,
          descricao: 'Declare int soma = 0;. Use um for de 1 a 10 somando na variável soma. Ao final, imprima o total (55).',
          codigoInicial: `#include <stdio.h>\n\nint main() {\n    // Some os números de 1 a 10 e imprima a soma\n    \n    return 0;\n}`,
          solucao: `#include <stdio.h>\n\nint main() {\n    int soma = 0;\n    for (int i = 1; i <= 10; i++) {\n        soma += i;\n    }\n    printf("Soma: %d\\n", soma);\n    return 0;\n}`,
          dica: 'Faça soma += i dentro do for e printf("Soma: %d\\n", soma); depois dele.',
          validar: (output, code) => {
            if (code.includes('soma') && code.includes('for') && code.includes('10')) {
              return { sucesso: true, mensagem: '🎉 Acúmulo realizado com sucesso! Soma = 55!' };
            }
            return { sucesso: false, mensagem: '⚠️ Acumule o valor da contagem dentro da variável soma.' };
          }
        }
      ]
    },

    {
      id: 'condicionais',
      numero: 4,
      titulo: 'Condicionais em C',
      subtitulo: 'if, else if, else e switch-case',
      icone: '🔀',
      xpModulo: 220,

      aula: {
        titulo: 'Tomada de Decisão com if, else e switch',
        tempoLeitura: '6 min',
        conteudo: `
### 📖 Como o C toma decisões
Em C, qualquer valor diferente de zero é considerado **verdadeiro** (\`true\`), e zero é **falso** (\`false\`).

\`\`\`c
int vida = 30;

if (vida > 50) {
    printf("Herói forte\\n");
} else if (vida > 0) {
    printf("Herói em perigo\\n");
} else {
    printf("Derrotado\\n");
}
\`\`\`

---

### 🎛️ O comando \`switch-case\`
Para comparar uma mesma variável inteira ou caractere com múltiplos valores:

\`\`\`c
char comando = 'A';
switch (comando) {
    case 'A':
        printf("Atacar!\\n");
        break;
    case 'D':
        printf("Defender!\\n");
        break;
    default:
        printf("Fugir!\\n");
        break;
}
\`\`\`
        `,
        quiz: {
          pergunta: 'Em C, o que acontece se esquecermos o comando "break" dentro de um case do switch?',
          opcoes: [
            { texto: 'O código continua executando os cases seguintes ("fall-through")', correta: true, feedback: 'Exato! Sem o break, a execução transborda para os próximos cases.' },
            { texto: 'O programa não compila', correta: false, feedback: 'O compilador aceita switch sem break, mas o comportamento pode ser indesejado.' },
            { texto: 'O computador desliga', correta: false, feedback: 'Obviamente não!' },
            { texto: 'Apenas o default é executado', correta: false, feedback: 'Os próximos cases são executados sequencialmente.' }
          ]
        }
      },

      videos: [
        {
          id: 'c-v4',
          titulo: 'Condicionais em C: if, else e switch-case descomplicados',
          autor: 'Programmer\'s Quest Academy',
          duracao: '07:30',
          url: 'https://www.youtube.com/watch?v=aG0K06cRkWs',
          descricao: 'Entenda como construir caminhos de execução lógica em programas em C.',
          ehPadrao: true
        }
      ],

      desafio: {
        titulo: 'Desafio: Testando Nível de Acesso',
        descricao: 'Declare int nivel = 15;. Se nivel >= 10, imprima "Acesso Permitido\\n", senão imprima "Acesso Negado\\n".',
        codigoInicial: `#include <stdio.h>\n\nint main() {\n    int nivel = 15;\n    // Escreva a estrutura if / else aqui\n    \n    return 0;\n}`,
        solucao: `#include <stdio.h>\n\nint main() {\n    int nivel = 15;\n    if (nivel >= 10) {\n        printf("Acesso Permitido\\n");\n    } else {\n        printf("Acesso Negado\\n");\n    }\n    return 0;\n}`,
        dica: 'if (nivel >= 10) { printf("Acesso Permitido\\n"); } else { ... }',
        xp: 140,
        validar: (output, code) => {
          if (code.includes('if') && code.includes('else') && code.includes('Acesso Permitido')) {
            return { sucesso: true, mensagem: '🎉 Portão destrancado! Nível 15 atende ao requisito!' };
          }
          return { sucesso: false, mensagem: '⚠️ Use if (nivel >= 10) e imprima "Acesso Permitido".' };
        }
      },

      exerciciosOpcionais: [
        {
          id: 'opt-c-4-1',
          titulo: 'Menu de Combate com switch',
          dificuldade: 'Médio',
          icone: '🗡️',
          xp: 75,
          descricao: 'Crie uma variável int acao = 1; e monte um switch(acao) com case 1: printf("Atacar"); break; e default: printf("Esquivar"); break;.',
          codigoInicial: `#include <stdio.h>\n\nint main() {\n    int acao = 1;\n    // switch com case 1 e default\n    \n    return 0;\n}`,
          solucao: `#include <stdio.h>\n\nint main() {\n    int acao = 1;\n    switch (acao) {\n        case 1:\n            printf("Atacar\\n");\n            break;\n        default:\n            printf("Esquivar\\n");\n            break;\n    }\n    return 0;\n}`,
          dica: 'Use switch (acao) { case 1: ... break; }',
          validar: (output, code) => {
            if (code.includes('switch') && code.includes('case 1') && code.includes('break')) {
              return { sucesso: true, mensagem: '🎉 Menu de combate via switch construído com sucesso!' };
            }
            return { sucesso: false, mensagem: '⚠️ Estruture o switch com case 1 e break.' };
          }
        }
      ]
    },

    {
      id: 'funcoes',
      numero: 5,
      titulo: 'Funções em C',
      subtitulo: 'Protótipos, parâmetros e retorno',
      icone: '🧩',
      xpModulo: 250,

      aula: {
        titulo: 'Modularizando Códigos com Funções em C',
        tempoLeitura: '7 min',
        conteudo: `
### 📖 Funções em C
Em C, precisamos declarar o tipo do retorno antes do nome da função. Se ela não retorna nada, usamos \`void\`:

\`\`\`c
#include <stdio.h>

// Função com retorno inteiro
int somar(int a, int b) {
    return a + b;
}

// Função sem retorno
void saudar() {
    printf("Bem-vindo ao reino!\\n");
}

int main() {
    saudar();
    int res = somar(10, 20);
    printf("Resultado: %d\\n", res);
    return 0;
}
\`\`\`
        `,
        quiz: {
          pergunta: 'Qual tipo de retorno usamos quando a função NÃO devolve nenhum valor?',
          opcoes: [
            { texto: 'void', correta: true, feedback: 'Exato! void significa vazio / sem retorno.' },
            { texto: 'null', correta: false, feedback: 'null não é tipo de retorno de função em C.' },
            { texto: 'empty', correta: false, feedback: 'empty não existe como palavra-chave em C.' },
            { texto: 'none', correta: false, feedback: 'none é usado em outras linguagens, não em C.' }
          ]
        }
      },

      videos: [
        {
          id: 'c-v5',
          titulo: 'Funções em C: Criação, Parâmetros e Boas Práticas',
          autor: 'Programmer\'s Quest Academy',
          duracao: '09:20',
          url: 'https://www.youtube.com/watch?v=eYk2X_hZ62Y',
          descricao: 'Aprenda a dividir seu programa em partes menores e reutilizáveis.',
          ehPadrao: true
        }
      ],

      desafio: {
        titulo: 'Desafio: Função de Cura do Clérigo',
        descricao: 'Crie uma função int curar(int vidaAtual, int bonus) que retorna a soma dos dois valores. No main, chame curar(50, 30) e imprima com %d.',
        codigoInicial: `#include <stdio.h>\n\n// Defina a função int curar(int vidaAtual, int bonus) aqui\n\nint main() {\n    // Chame a função curar(50, 30) e imprima o resultado\n    \n    return 0;\n}`,
        solucao: `#include <stdio.h>\n\nint curar(int vidaAtual, int bonus) {\n    return vidaAtual + bonus;\n}\n\nint main() {\n    int vidaNova = curar(50, 30);\n    printf("Vida restaurada: %d\\n", vidaNova);\n    return 0;\n}`,
        dica: 'int curar(int vidaAtual, int bonus) { return vidaAtual + bonus; }',
        xp: 160,
        validar: (output, code) => {
          if (code.includes('curar') && code.includes('return') && code.includes('printf')) {
            return { sucesso: true, mensagem: '🎉 Feitiço de cura conjurado! Função em C executada perfeitamente!' };
          }
          return { sucesso: false, mensagem: '⚠️ Crie a função curar com retorno int e chame-a dentro do main.' };
        }
      },

      exerciciosOpcionais: [
        {
          id: 'opt-c-5-1',
          titulo: 'Função de Multiplicação de Dano',
          dificuldade: 'Fácil',
          icone: '⚔️',
          xp: 65,
          descricao: 'Crie int critico(int dano) que retorna o dobro do dano (dano * 2). Teste com critico(40) no main.',
          codigoInicial: `#include <stdio.h>\n\n// Função int critico(int dano)\n\nint main() {\n    \n    return 0;\n}`,
          solucao: `#include <stdio.h>\n\nint critico(int dano) {\n    return dano * 2;\n}\n\nint main() {\n    printf("Critico: %d\\n", critico(40));\n    return 0;\n}`,
          dica: 'Retorne dano * 2.',
          validar: (output, code) => {
            if (code.includes('critico') && code.includes('* 2')) {
              return { sucesso: true, mensagem: '🎉 Função de golpe crítico forjada com perfeição!' };
            }
            return { sucesso: false, mensagem: '⚠️ Crie a função critico multiplicando por 2.' };
          }
        }
      ]
    },

    {
      id: 'desafio-final',
      numero: 6,
      titulo: 'Desafio Final em C — O Boss',
      subtitulo: 'Projeto Integrador de Fechamento',
      icone: '👑',
      xpModulo: 300,

      aula: {
        titulo: 'A Coroação do Aprendiz em C',
        tempoLeitura: '4 min',
        conteudo: `
### 🏰 O Grande Teste da Torre de C
Parabéns por chegar até aqui! Na linguagem C, dominar a sintaxe básica, condicionais, loops e funções é o primeiro e mais importante degrau para se tornar um engenheiro de software de alto nível.

No desafio final, uniremos controle de fluxo e funções para vencer o Boss!
        `,
        quiz: {
          pergunta: 'Qual é o papel da função main() em um programa executável em C?',
          opcoes: [
            { texto: 'É o ponto inicial de execução de todo programa C', correta: true, feedback: 'Exato! A execução do binário sempre se inicia na main().' },
            { texto: 'Serve apenas para importar bibliotecas', correta: false, feedback: 'A importação é feita com diretivas #include.' },
            { texto: 'É opcional e pode ser omitida', correta: false, feedback: 'A main() é estritamente obrigatória em executáveis C.' },
            { texto: 'Só pode conter laços for', correta: false, feedback: 'main() pode conter qualquer lógica válida.' }
          ]
        }
      },

      videos: [
        {
          id: 'c-v6',
          titulo: 'Revisão Geral e Próximos Passos na Linguagem C',
          autor: 'Programmer\'s Quest Academy',
          duracao: '10:15',
          url: 'https://www.youtube.com/watch?v=2ybLDQngjEQ',
          descricao: 'Entenda como ponteiros, vetores e structs dão sequência aos fundamentos de C.',
          ehPadrao: true
        }
      ],

      desafio: {
        titulo: 'O Boss Final de C: Simulação de Batalha',
        descricao: 'Escreva um programa em C completo que declare int vidaBoss = 100;, use um loop while ou for para subtrair dano até o boss ser derrotado, e ao final imprima "Boss derrotado!".',
        codigoInicial: `#include <stdio.h>\n\nint main() {\n    int vidaBoss = 100;\n    // Use um loop para zerar vidaBoss e imprima "Boss derrotado!"\n    \n    return 0;\n}`,
        solucao: `#include <stdio.h>\n\nint main() {\n    int vidaBoss = 100;\n    while (vidaBoss > 0) {\n        vidaBoss -= 25;\n    }\n    printf("Boss derrotado!\\n");\n    return 0;\n}`,
        dica: 'while (vidaBoss > 0) { vidaBoss -= 25; } printf("Boss derrotado!\\n");',
        xp: 250,
        validar: (output, code) => {
          const hasInclude = code.includes('#include <stdio.h>');
          const hasLoop = code.includes('while') || code.includes('for');
          const hasBoss = code.includes('Boss derrotado');

          if (hasInclude && hasLoop && hasBoss) {
            return { sucesso: true, mensagem: '👑 VITÓRIA! Você concluiu a Trilha em C e derrotou o Boss!' };
          }
          return { sucesso: false, mensagem: '⚠️ Una #include <stdio.h>, um loop de combate e o printf("Boss derrotado!\\n").' };
        }
      },

      exerciciosOpcionais: [
        {
          id: 'opt-c-6-1',
          titulo: 'Array Simples de Dano em C',
          dificuldade: 'Desafiador',
          icone: '📊',
          xp: 90,
          descricao: 'Declare um array de 3 ataques: int ataques[3] = {10, 20, 30}; e imprima a soma com um loop for.',
          codigoInicial: `#include <stdio.h>\n\nint main() {\n    int ataques[3] = {10, 20, 30};\n    int total = 0;\n    // Some os elementos com for e imprima\n    \n    return 0;\n}`,
          solucao: `#include <stdio.h>\n\nint main() {\n    int ataques[3] = {10, 20, 30};\n    int total = 0;\n    for (int i = 0; i < 3; i++) {\n        total += ataques[i];\n    }\n    printf("Total: %d\\n", total);\n    return 0;\n}`,
          dica: 'for (int i = 0; i < 3; i++) { total += ataques[i]; }',
          validar: (output, code) => {
            if (code.includes('ataques[') && code.includes('for')) {
              return { sucesso: true, mensagem: '🎉 Manipulação de vetores em C concluída com honra!' };
            }
            return { sucesso: false, mensagem: '⚠️ Itere sobre o array ataques com um for.' };
          }
        }
      ]
    }
  ]
};
