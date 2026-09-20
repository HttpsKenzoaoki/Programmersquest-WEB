/**
 * javascript.js — Conteúdo programático completo da Trilha JavaScript
 * Inclui: Metadados da Trilha, Introdução, Aulas Teóricas com Quizzes,
 * Vídeos Tutoriais, Desafio Obrigatório e Múltiplos Exercícios Opcionais.
 */

export const cursoJavaScript = {
  id: 'javascript',
  titulo: 'JavaScript',
  subtitulo: 'Trilha Interativa Completa',
  badge: '✨ EXECUÇÃO REAL',
  badgeTipo: 'real', // 'real' | 'beta'
  icone: '⚡',
  cor: '#F7DF1E',
  corBg: 'rgba(247, 223, 30, 0.08)',
  corBorda: 'rgba(247, 223, 30, 0.2)',
  xpTotalEstimado: 1200,
  duracaoEstimada: '15 horas',
  nivelRecomendado: 'Iniciante ao Intermediário',
  descricaoCurta: 'Aprenda JavaScript com execução real no navegador. Escreva código e veja o resultado instantaneamente!',
  
  // Dados da tela de Introdução da Trilha
  introducao: {
    chamada: 'Domine a Linguagem da Web e dos Jogos!',
    apresentacao: 'Bem-vindo à Trilha de JavaScript do Programmer\'s Quest! Aqui você aprenderá desde os primeiros comandos até a criação de lógica para combates de RPG, com execução real do seu código diretamente no navegador.',
    metodologia: [
      {
        icone: '📖',
        titulo: 'Aulas Diretas ao Ponto',
        descricao: 'Conceitos explicados de forma simples, com exemplos práticos e testes rápidos de fixação.'
      },
      {
        icone: '📺',
        titulo: 'Vídeos Tutoriais Integrados',
        descricao: 'Assista a tutoriais selecionados e adicione seus próprios vídeos de estudo para revisar quando quiser.'
      },
      {
        icone: '⚔️',
        titulo: 'Desafios com Editor Monaco',
        descricao: 'Escreva código real com o mesmo editor do VS Code e receba feedback em milissegundos.'
      },
      {
        icone: '🎯',
        titulo: 'Exercícios Opcionais para Treino',
        descricao: 'Mais de 18 exercícios extras para você exercitar sua lógica, ganhar XP bônus e dominar o conteúdo.'
      },
      {
        icone: '👑',
        titulo: 'Batalha do Boss Final',
        descricao: 'Um grande projeto integrador ao final da trilha para coroar sua jornada como Mestre JavaScript.'
      }
    ],
    competencias: [
      'Entender e aplicar lógica de programação estruturada',
      'Manipular variáveis, tipos primitivos e constantes',
      'Automatizar repetições com loops (for, while)',
      'Criar estruturas condicionais avançadas (if, else, switch)',
      'Construir funções modulares e reutilizáveis',
      'Executar e debugar código JavaScript em tempo real'
    ]
  },

  // Módulos do Curso
  modulos: [
    {
      id: 'primeiro-codigo',
      numero: 1,
      titulo: 'Primeiro Código',
      subtitulo: 'Introdução & console.log',
      icone: '💡',
      xpModulo: 150,
      
      // Aula Teórica
      aula: {
        titulo: 'O que é JavaScript e seu Primeiro Código',
        tempoLeitura: '5 min',
        conteudo: `
### 📖 O que é JavaScript?
JavaScript é a linguagem de programação mais popular do mundo! Ela foi criada para tornar as páginas da web interativas e hoje roda em navegadores, servidores (Node.js), aplicativos de celular e jogos.

O grande diferencial do JavaScript no **Programmer's Quest** é que **ele roda de verdade no seu navegador**! Quando você clica em *Executar*, uma máquina virtual isolada executa suas instruções imediatamente.

---

### 🧠 O comando principal: \`console.log()\`
Para fazer o computador nos responder ou mostrar uma mensagem, usamos o comando:

\`\`\`javascript
console.log("Olá, aventureiro!");
\`\`\`

- **\`console\`**: é o painel de mensagens do ambiente.
- **\`.log()\`**: é a ação de imprimir ou registrar algo.
- **\`"..."\`**: o texto dentro de aspas duplas (ou simples) é chamado de **String**.

---

### 💡 Sintaxe e Boas Práticas
1. Todo texto puro deve ficar entre aspas (\`"texto"\` ou \`'texto'\`).
2. Números podem ser passados sem aspas: \`console.log(42);\`.
3. O ponto e vírgula \`;\` ao final é recomendado, embora opcional em JS.
        `,
        quiz: {
          pergunta: 'Qual comando usamos em JavaScript para exibir uma mensagem no console?',
          opcoes: [
            { texto: 'printf("Olá");', correta: false, feedback: 'printf é a função usada na Linguagem C.' },
            { texto: 'console.log("Olá");', correta: true, feedback: 'Exato! console.log() é a instrução padrão em JavaScript.' },
            { texto: 'print("Olá");', correta: false, feedback: 'print é muito comum em Python, mas em JS usamos console.log().' },
            { texto: 'echo "Olá";', correta: false, feedback: 'echo é comando do PHP e Bash.' }
          ]
        }
      },

      // Vídeos Tutoriais
      videos: [
        {
          id: 'js-v1',
          titulo: 'JavaScript em 5 Minutos: Sintaxe e console.log',
          autor: 'Programmer\'s Quest Academy',
          duracao: '04:30',
          url: 'https://www.youtube.com/watch?v=W6NZfCO5SIk',
          descricao: 'Entenda como o JavaScript funciona e como executar seus primeiros comandos no console.',
          ehPadrao: true
        }
      ],

      // Desafio Principal Obrigatório
      desafio: {
        titulo: 'Primeiro Desafio: Hello World!',
        descricao: 'Escreva um programa que imprima exatamente a mensagem "Hello World!" no console.',
        codigoInicial: `// Imprima "Hello World!" usando console.log\n`,
        solucao: `console.log("Hello World!");`,
        dica: 'Use console.log("Hello World!"); exatamente com as letras maiúsculas e o ponto de exclamação.',
        xp: 100,
        validar: (output, code) => {
          const limpo = output.trim();
          if (limpo === 'Hello World!') {
            return { sucesso: true, mensagem: '🎉 Perfeito! Seu primeiro programa JavaScript rodou com sucesso!' };
          }
          if (limpo.toLowerCase() === 'hello world!') {
            return { sucesso: false, mensagem: '⚠️ Quase lá! Atenção às maiúsculas e minúsculas: "Hello World!"' };
          }
          if (limpo === '') {
            return { sucesso: false, mensagem: '⚠️ Nenhuma saída detectada! Use console.log("Hello World!").' };
          }
          return { sucesso: false, mensagem: `⚠️ Saída esperada: "Hello World!", mas recebemos: "${limpo}"` };
        }
      },

      // Exercícios Opcionais
      exerciciosOpcionais: [
        {
          id: 'opt-js-1-1',
          titulo: 'Apresentação do Herói',
          dificuldade: 'Fácil',
          icone: '🛡️',
          xp: 50,
          descricao: 'Crie um programa que imprima três linhas no console: seu nome de herói na primeira linha, sua classe na segunda linha e seu nível na terceira linha.',
          codigoInicial: `// Imprima 3 linhas:\n// Linha 1: "Herói: Arthur"\n// Linha 2: "Classe: Mago"\n// Linha 3: "Nível: 1"\n\n`,
          solucao: `console.log("Herói: Arthur");\nconsole.log("Classe: Mago");\nconsole.log("Nível: 1");`,
          dica: 'Use três chamadas separadas de console.log(...) uma abaixo da outra.',
          validar: (output, code) => {
            const linhas = output.trim().split('\n').map(l => l.trim()).filter(Boolean);
            if (linhas.length >= 3) {
              return { sucesso: true, mensagem: '🎉 Excelente! Sua ficha de aventureiro foi impressa com sucesso!' };
            }
            return { sucesso: false, mensagem: '⚠️ Você precisa imprimir pelo menos 3 linhas com console.log().' };
          }
        },
        {
          id: 'opt-js-1-2',
          titulo: 'Grito de Guerra com Moldura',
          dificuldade: 'Fácil',
          icone: '⚔️',
          xp: 60,
          descricao: 'Imprima um grito de guerra emoldurado com asteriscos. Exemplo:\n**********\n* AVANTE! *\n**********',
          codigoInicial: `// Imprima um grito de guerra com moldura de asteriscos:\n// Linha 1: **********\n// Linha 2: * AVANTE! *\n// Linha 3: **********\n\n`,
          solucao: `console.log("**********");\nconsole.log("* AVANTE! *");\nconsole.log("**********");`,
          dica: 'Cada linha deve ser impressa com seu respectivo console.log().',
          validar: (output, code) => {
            const saida = output.trim();
            if (saida.includes('***') && (saida.includes('AVANTE') || saida.includes('!'))) {
              return { sucesso: true, mensagem: '🎉 Grito de guerra lendário! A moldura ficou incrível!' };
            }
            return { sucesso: false, mensagem: '⚠️ Lembre-se de colocar as linhas de asteriscos e a mensagem central.' };
          }
        },
        {
          id: 'opt-js-1-3',
          titulo: 'Cálculo da Poção de Cura',
          dificuldade: 'Médio',
          icone: '🧪',
          xp: 70,
          descricao: 'Imprima o resultado da soma de vida: um herói tem 40 de HP e bebeu uma poção que dá 25 de HP. Use console.log com expressão matemática direta para imprimir 65.',
          codigoInicial: `// Imprima a soma direta de 40 + 25 sem aspas:\n\n`,
          solucao: `console.log(40 + 25);`,
          dica: 'Você pode passar contas matemáticas diretamente dentro do console.log(40 + 25);',
          validar: (output, code) => {
            if (output.includes('65')) {
              return { sucesso: true, mensagem: '🎉 HP calculado com exatidão! Total restaurado: 65!' };
            }
            return { sucesso: false, mensagem: '⚠️ O console precisa exibir o número 65 (resultado de 40 + 25).' };
          }
        }
      ]
    },

    {
      id: 'variaveis',
      numero: 2,
      titulo: 'Variáveis & Tipos de Dados',
      subtitulo: 'let, const, números e strings',
      icone: '📦',
      xpModulo: 180,
      
      aula: {
        titulo: 'Guardando Dados com Variáveis',
        tempoLeitura: '6 min',
        conteudo: `
### 📖 Para que servem variáveis?
Em um jogo de RPG, seu personagem tem nome, pontos de vida (HP), nível e quantidade de ouro. Todos esses dados mudam ao longo da jornada!

Variáveis são como **caixas etiquetadas** na memória do computador onde guardamos informações.

---

### 🧠 Como declarar variáveis em JavaScript
Hoje usamos duas palavras-chave principais:

1. **\`let\`**: para valores que podem mudar durante a execução.
\`\`\`javascript
let vida = 100;
vida = 80; // Levou dano!
\`\`\`

2. **\`const\`**: para valores constantes que nunca devem ser alterados.
\`\`\`javascript
const nomeHeroi = "Aldor";
\`\`\`

---

### 🧩 Tipos de Dados Básicos
- **Number**: números inteiros ou decimais (\`100\`, \`3.14\`, \`-5\`).
- **String**: textos entre aspas (\`"Mago"\`, \`'Poção de Fogo'\`).
- **Boolean**: verdadeiro ou falso (\`true\` ou \`false\`).

---

### 🔗 Concatenação de Strings
Podemos juntar textos usando o operador \`+\` ou interpolação com crases (\`template literals\`):
\`\`\`javascript
let nivel = 5;
console.log("Nível do Herói: " + nivel);
\`\`\`
        `,
        quiz: {
          pergunta: 'Qual palavra-chave usamos para declarar uma variável cujo valor PODE ser alterado?',
          opcoes: [
            { texto: 'const', correta: false, feedback: 'const cria constantes; o valor não pode ser reatribuído.' },
            { texto: 'let', correta: true, feedback: 'Correto! let permite reatribuir o valor da variável livremente.' },
            { texto: 'static', correta: false, feedback: 'static é usado em classes orientadas a objetos.' },
            { texto: 'fixed', correta: false, feedback: 'fixed não é uma palavra-chave para declarar variáveis em JS.' }
          ]
        }
      },

      videos: [
        {
          id: 'js-v2',
          titulo: 'Variáveis em JavaScript: let vs const e Tipos',
          autor: 'Programmer\'s Quest Academy',
          duracao: '06:15',
          url: 'https://www.youtube.com/watch?v=Ptbk2af68e8',
          descricao: 'Aprenda a diferença prática entre let, const e como manipular dados em variáveis.',
          ehPadrao: true
        }
      ],

      desafio: {
        titulo: 'Desafio: Ficha do Personagem',
        descricao: 'Declare uma variável "nome" com o valor "Heroi", uma variável "nivel" com o valor 10 e uma variável "mana" com o valor 50. Em seguida, imprima exatamente "Heroi nivel 10 mana 50".',
        codigoInicial: `// 1. Declare 'nome' com valor "Heroi"\n// 2. Declare 'nivel' com valor 10\n// 3. Declare 'mana' com valor 50\n// 4. Imprima: "Heroi nivel 10 mana 50"\n\n`,
        solucao: `let nome = "Heroi";\nlet nivel = 10;\nlet mana = 50;\nconsole.log(nome + " nivel " + nivel + " mana " + mana);`,
        dica: 'Lembre-se de concatenar com espaços: nome + " nivel " + nivel + " mana " + mana',
        xp: 120,
        validar: (output, code) => {
          const saida = output.trim();
          if (saida.toLowerCase().includes('heroi') && saida.includes('10') && saida.includes('50')) {
            return { sucesso: true, mensagem: '🎉 Perfeito! Ficha do personagem criada e impressa com sucesso!' };
          }
          return { sucesso: false, mensagem: '⚠️ A saída deve conter "Heroi nivel 10 mana 50". Verifique os espaços e valores.' };
        }
      },

      exerciciosOpcionais: [
        {
          id: 'opt-js-2-1',
          titulo: 'Calculadora de Dano Crítico',
          dificuldade: 'Fácil',
          icone: '💥',
          xp: 60,
          descricao: 'Declare uma variável "ataqueBase" valendo 30 e "multiplicadorCritico" valendo 2. Imprima a mensagem: "Dano Crítico: " seguido do resultado da multiplicação.',
          codigoInicial: `// Declare ataqueBase = 30 e multiplicadorCritico = 2\n// Imprima: "Dano Crítico: 60"\n\n`,
          solucao: `let ataqueBase = 30;\nlet multiplicadorCritico = 2;\nconsole.log("Dano Crítico: " + (ataqueBase * multiplicadorCritico));`,
          dica: 'Multiplique as variáveis usando o operador * dentro do console.log().',
          validar: (output, code) => {
            if (output.includes('60')) {
              return { sucesso: true, mensagem: '🎉 Golpe Crítico! Dano 60 calculado com perfeição!' };
            }
            return { sucesso: false, mensagem: '⚠️ O resultado 60 não foi encontrado na saída.' };
          }
        },
        {
          id: 'opt-js-2-2',
          titulo: 'Conversor de Moedas de Ouro',
          dificuldade: 'Médio',
          icone: '🪙',
          xp: 70,
          descricao: 'Sabendo que 1 moeda de ouro vale 10 moedas de prata e cada moeda de prata vale 10 moedas de cobre, calcule quantas moedas de cobre equivalem a 5 moedas de ouro.',
          codigoInicial: `let ouro = 5;\n// Calcule as moedas de cobre (ouro * 10 * 10)\n// Imprima: "5 ouros equivalem a 500 cobres"\n\n`,
          solucao: `let ouro = 5;\nlet cobres = ouro * 10 * 10;\nconsole.log(ouro + " ouros equivalem a " + cobres + " cobres");`,
          dica: 'Multiplique ouro por 100 para descobrir a quantidade de cobres (5 * 100 = 500).',
          validar: (output, code) => {
            if (output.includes('500')) {
              return { sucesso: true, mensagem: '🎉 Tesouro convertido com sucesso! 500 moedas de cobre!' };
            }
            return { sucesso: false, mensagem: '⚠️ O valor esperado de 500 cobres não foi exibido.' };
          }
        },
        {
          id: 'opt-js-2-3',
          titulo: 'Troca de Itens no Inventário',
          dificuldade: 'Desafiador',
          icone: '🎒',
          xp: 80,
          descricao: 'Você tem slot1 = "Espada" e slot2 = "Escudo". Sem escrever os nomes diretamente de novo, faça a troca dos dois valores usando uma variável auxiliar "temp", de modo que slot1 fique com "Escudo" e slot2 fique com "Espada".',
          codigoInicial: `let slot1 = "Espada";\nlet slot2 = "Escudo";\n\n// Faça a troca dos valores aqui usando uma variável 'temp'\n\nconsole.log("Slot 1: " + slot1);\nconsole.log("Slot 2: " + slot2);\n`,
          solucao: `let slot1 = "Espada";\nlet slot2 = "Escudo";\nlet temp = slot1;\nslot1 = slot2;\nslot2 = temp;\nconsole.log("Slot 1: " + slot1);\nconsole.log("Slot 2: " + slot2);`,
          dica: 'Guarde slot1 em temp antes de sobrescrever slot1 com slot2.',
          validar: (output, code) => {
            const l1 = output.includes('Slot 1: Escudo');
            const l2 = output.includes('Slot 2: Espada');
            if (l1 && l2) {
              return { sucesso: true, mensagem: '🎉 Algoritmo clássico de swap executado com maestria!' };
            }
            return { sucesso: false, mensagem: '⚠️ Slot 1 deve conter "Escudo" e Slot 2 deve conter "Espada".' };
          }
        }
      ]
    },

    {
      id: 'loops',
      numero: 3,
      titulo: 'Loops & Repetições',
      subtitulo: 'for, while e automação',
      icone: '🔄',
      xpModulo: 200,

      aula: {
        titulo: 'Loops: Automatizando Repetições',
        tempoLeitura: '7 min',
        conteudo: `
### 📖 Por que usar Loops?
Imagine que você precisa fazer um guerreiro treinar 100 golpes de espada. Você escreveria \`console.log("Golpe!");\` 100 vezes? Claro que não!

Loops permitem repetir um bloco de código quantas vezes forem necessárias.

---

### 🔁 O Loop \`for\`
O \`for\` é o loop mais utilizado quando sabemos de antemão quantas vezes queremos repetir uma ação:

\`\`\`javascript
for (let i = 1; i <= 5; i++) {
  console.log("Ataque número " + i);
}
\`\`\`

Ele é dividido em 3 partes:
1. **Inicialização**: \`let i = 1\` (onde o contador começa).
2. **Condição**: \`i <= 5\` (enquanto for verdade, o loop roda).
3. **Incremento**: \`i++\` (soma 1 a cada volta).

---

### ⏳ O Loop \`while\`
O \`while\` é ideal quando repetimos algo enquanto uma condição persistir:

\`\`\`javascript
let mana = 10;
while (mana > 0) {
  console.log("Lançando feitiço! Mana restante: " + mana);
  mana = mana - 2;
}
\`\`\`
        `,
        quiz: {
          pergunta: 'Quantas vezes o loop "for (let i = 0; i < 4; i++)" será executado?',
          opcoes: [
            { texto: '3 vezes', correta: false, feedback: 'Começando em 0, ele executa para i=0, 1, 2, 3.' },
            { texto: '4 vezes', correta: true, feedback: 'Perfeito! Os valores de i são 0, 1, 2 e 3 (total de 4 repetições).' },
            { texto: '5 vezes', correta: false, feedback: 'Para rodar 5 vezes a condição teria que ser i <= 4.' },
            { texto: 'Infinitas vezes', correta: false, feedback: 'O incremento i++ garante que a condição i < 4 deixará de ser verdadeira.' }
          ]
        }
      },

      videos: [
        {
          id: 'js-v3',
          titulo: 'Loops em JavaScript: Dominando for e while',
          autor: 'Programmer\'s Quest Academy',
          duracao: '07:45',
          url: 'https://www.youtube.com/watch?v=48yO_pnhp_k',
          descricao: 'Compreenda laços de repetição na prática com exemplos e dicas para evitar loops infinitos.',
          ehPadrao: true
        }
      ],

      desafio: {
        titulo: 'Desafio: Contador de Níveis',
        descricao: 'Escreva um loop for que imprima os números de 1 a 5, cada um em uma linha.',
        codigoInicial: `// Use um loop for para imprimir de 1 a 5\n\n`,
        solucao: `for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}`,
        dica: 'Comece com let i = 1; a condição i <= 5; e o incremento i++.',
        xp: 130,
        validar: (output, code) => {
          const numeros = output.trim().split('\n').map(n => n.trim()).filter(Boolean);
          if (numeros.join(',') === '1,2,3,4,5' || output.includes('1\n2\n3\n4\n5')) {
            return { sucesso: true, mensagem: '🎉 Loop perfeito! Todos os 5 níveis foram contados!' };
          }
          return { sucesso: false, mensagem: '⚠️ A saída esperada é os números 1, 2, 3, 4 e 5, cada um em sua linha.' };
        }
      },

      exerciciosOpcionais: [
        {
          id: 'opt-js-3-1',
          titulo: 'Contagem Regressiva para a Batalha',
          dificuldade: 'Fácil',
          icone: '⏳',
          xp: 60,
          descricao: 'Faça um loop que faça a contagem regressiva de 5 até 1 e, ao final, imprima "ATACAR!".',
          codigoInicial: `// Loop de 5 até 1 decrescente\n// Depois imprima "ATACAR!"\n\n`,
          solucao: `for (let i = 5; i >= 1; i--) {\n  console.log(i);\n}\nconsole.log("ATACAR!");`,
          dica: 'Inicie com let i = 5; condição i >= 1; e use i-- para subtrair.',
          validar: (output, code) => {
            const tem5 = output.includes('5');
            const tem1 = output.includes('1');
            const temAtacar = output.toUpperCase().includes('ATACAR');
            if (tem5 && tem1 && temAtacar) {
              return { sucesso: true, mensagem: '🎉 Contagem regressiva precisa! Os portões foram rompidos!' };
            }
            return { sucesso: false, mensagem: '⚠️ Certifique-se de contar de 5 até 1 e imprimir "ATACAR!".' };
          }
        },
        {
          id: 'opt-js-3-2',
          titulo: 'Tabuada Mágica do 7',
          dificuldade: 'Médio',
          icone: '✨',
          xp: 75,
          descricao: 'Imprima a tabuada do 7 (de 7 x 1 até 7 x 5) no formato: "7 x 1 = 7", "7 x 2 = 14", etc.',
          codigoInicial: `// Imprima a tabuada do 7 de 1 a 5 usando for:\n\n`,
          solucao: `for (let i = 1; i <= 5; i++) {\n  console.log("7 x " + i + " = " + (7 * i));\n}`,
          dica: 'Dentro do loop for de 1 a 5, faça console.log("7 x " + i + " = " + (7 * i));',
          validar: (output, code) => {
            if (output.includes('7') && output.includes('14') && output.includes('21') && output.includes('28') && output.includes('35')) {
              return { sucesso: true, mensagem: '🎉 Tabuada mágica dominada com sucesso!' };
            }
            return { sucesso: false, mensagem: '⚠️ Verifique se todos os resultados (7, 14, 21, 28, 35) estão sendo impressos.' };
          }
        },
        {
          id: 'opt-js-3-3',
          titulo: 'Acumulador de Tesouros (Soma com Loop)',
          dificuldade: 'Médio',
          icone: '💰',
          xp: 85,
          descricao: 'Crie uma variável "totalOuro = 0". Use um loop for para somar os valores de 1 a 10 nessa variável. No fim, imprima o total acumulado (deve dar 55).',
          codigoInicial: `let totalOuro = 0;\n// Some os números de 1 a 10 em totalOuro\n\n// Imprima o totalOuro ao final:\n\n`,
          solucao: `let totalOuro = 0;\nfor (let i = 1; i <= 10; i++) {\n  totalOuro += i;\n}\nconsole.log("Total: " + totalOuro);`,
          dica: 'A cada volta do loop faça totalOuro = totalOuro + i;',
          validar: (output, code) => {
            if (output.includes('55')) {
              return { sucesso: true, mensagem: '🎉 Baú cheio! A soma de 1 a 10 é exatamente 55!' };
            }
            return { sucesso: false, mensagem: '⚠️ O total acumulado esperado é 55.' };
          }
        }
      ]
    },

    {
      id: 'condicionais',
      numero: 4,
      titulo: 'Condicionais & Tomada de Decisão',
      subtitulo: 'if, else if, else e operadores',
      icone: '🔀',
      xpModulo: 220,

      aula: {
        titulo: 'Tomando Decisões com if e else',
        tempoLeitura: '6 min',
        conteudo: `
### 📖 A Arte da Escolha
Em um jogo, se o herói tiver vida > 0, ele continua em pé; caso contrário, é Fim de Jogo. Essas bifurcações no caminho do código são feitas com **condicionais**.

---

### 🧠 A Estrutura \`if\` e \`else\`
\`\`\`javascript
let vida = 45;

if (vida > 50) {
  console.log("Herói saudável!");
} else if (vida > 0) {
  console.log("Herói ferido, tome cuidado!");
} else {
  console.log("Herói derrotado!");
}
\`\`\`

---

### ⚖️ Operadores de Comparação
- \`===\` : Igual em valor e tipo (sempre prefira \`===\` a \`==\`).
- \`!==\` : Diferente.
- \`>\` e \`>=\` : Maior e Maior ou igual.
- \`<\` e \`<=\` : Menor e Menor ou igual.

---

### 🤝 Operadores Lógicos
- \`&&\` (E / AND): Ambas as condições devem ser verdadeiras.
- \`||\` (OU / OR): Pelo menos uma condição deve ser verdadeira.
- \`!\` (NÃO / NOT): Inverte o valor lógico.
        `,
        quiz: {
          pergunta: 'Se "let nivel = 12", qual bloco será executado em "if (nivel >= 15) { ... } else { ... }"?',
          opcoes: [
            { texto: 'O bloco do if', correta: false, feedback: '12 não é maior nem igual a 15, portanto o if é falso.' },
            { texto: 'O bloco do else', correta: true, feedback: 'Correto! Como 12 >= 15 é falso, o código segue para o else.' },
            { texto: 'Ambos os blocos', correta: false, feedback: 'Apenas um dos caminhos é executado.' },
            { texto: 'Nenhum dos dois', correta: false, feedback: 'O else sempre é acionado quando o if é falso.' }
          ]
        }
      },

      videos: [
        {
          id: 'js-v4',
          titulo: 'Condicionais em JavaScript: if, else e operadores',
          autor: 'Programmer\'s Quest Academy',
          duracao: '08:10',
          url: 'https://www.youtube.com/watch?v=J8WkC_V4Y_g',
          descricao: 'Domine tomadas de decisão lógicas e como combinar operadores relacionais e lógicos.',
          ehPadrao: true
        }
      ],

      desafio: {
        titulo: 'Desafio: O Guardião dos Portões',
        descricao: 'Declare uma variável "vida" com valor 75. Se vida for maior que 50, imprima "Vivo". Caso contrário, imprima "Perigo".',
        codigoInicial: `let vida = 75;\n// Se vida > 50, imprima "Vivo", senão imprima "Perigo"\n\n`,
        solucao: `let vida = 75;\nif (vida > 50) {\n  console.log("Vivo");\n} else {\n  console.log("Perigo");\n}`,
        dica: 'Use if (vida > 50) { console.log("Vivo"); } else { console.log("Perigo"); }',
        xp: 140,
        validar: (output, code) => {
          const saida = output.trim();
          if (saida === 'Vivo') {
            return { sucesso: true, mensagem: '🎉 Decisão correta! O herói foi classificado como "Vivo"!' };
          }
          return { sucesso: false, mensagem: '⚠️ Para vida = 75, a saída esperada deve ser exatamente "Vivo".' };
        }
      },

      exerciciosOpcionais: [
        {
          id: 'opt-js-4-1',
          titulo: 'Validador de Entrada na Taverna',
          dificuldade: 'Fácil',
          icone: '🍺',
          xp: 60,
          descricao: 'Dado "let idade = 20", use if/else para imprimir "Entrada permitida" se idade for >= 18, ou "Entrada negada" se for menor.',
          codigoInicial: `let idade = 20;\n// Verifique se tem 18 anos ou mais\n\n`,
          solucao: `let idade = 20;\nif (idade >= 18) {\n  console.log("Entrada permitida");\n} else {\n  console.log("Entrada negada");\n}`,
          dica: 'A condição é if (idade >= 18).',
          validar: (output, code) => {
            if (output.includes('Entrada permitida')) {
              return { sucesso: true, mensagem: '🎉 Acesso concedido à Taverna do Dragão!' };
            }
            return { sucesso: false, mensagem: '⚠️ Deveria imprimir "Entrada permitida".' };
          }
        },
        {
          id: 'opt-js-4-2',
          titulo: 'Raridade do Item Encontrado',
          dificuldade: 'Médio',
          icone: '💎',
          xp: 75,
          descricao: 'Dado "let poder = 85": se poder >= 90 imprima "Lendario", se poder >= 70 imprima "Raro", senão imprima "Comum".',
          codigoInicial: `let poder = 85;\n// Classifique o item em Lendario, Raro ou Comum:\n\n`,
          solucao: `let poder = 85;\nif (poder >= 90) {\n  console.log("Lendario");\n} else if (poder >= 70) {\n  console.log("Raro");\n} else {\n  console.log("Comum");\n}`,
          dica: 'Use else if (poder >= 70) após o primeiro if.',
          validar: (output, code) => {
            if (output.includes('Raro')) {
              return { sucesso: true, mensagem: '🎉 Item identificado: Raro! Excelente drop!' };
            }
            return { sucesso: false, mensagem: '⚠️ Para poder 85 o item deve ser classificado como "Raro".' };
          }
        },
        {
          id: 'opt-js-4-3',
          titulo: 'Passe VIP com Operador Lógico &&',
          dificuldade: 'Desafiador',
          icone: '🗝️',
          xp: 85,
          descricao: 'Para abrir o baú secreto, o jogador precisa ter nível >= 10 E ter a chave = true. Declare "let nivel = 12" e "let temChave = true". Imprima "Baú aberto!" se atender aos dois requisitos, senão imprima "Trancado!".',
          codigoInicial: `let nivel = 12;\nlet temChave = true;\n\n// Verifique com && se nivel >= 10 E temChave\n\n`,
          solucao: `let nivel = 12;\nlet temChave = true;\nif (nivel >= 10 && temChave) {\n  console.log("Baú aberto!");\n} else {\n  console.log("Trancado!");\n}`,
          dica: 'Use o operador &&: if (nivel >= 10 && temChave === true)',
          validar: (output, code) => {
            if (output.includes('Baú aberto')) {
              return { sucesso: true, mensagem: '🎉 Tesouro lendário destravado com sucesso!' };
            }
            return { sucesso: false, mensagem: '⚠️ Com nível 12 e chave true, o baú deveria estar aberto.' };
          }
        }
      ]
    },

    {
      id: 'funcoes',
      numero: 5,
      titulo: 'Funções & Reutilização',
      subtitulo: 'function, parâmetros e return',
      icone: '🧩',
      xpModulo: 250,

      aula: {
        titulo: 'Organizando Código com Funções',
        tempoLeitura: '7 min',
        conteudo: `
### 📖 O que são Funções?
Funções são como **feitiços prontos no seu livro de magias**. Você define a fórmula uma vez e pode invocá-la quando quiser, passando diferentes ingredientes (parâmetros)!

---

### 🧠 Como criar uma Função
\`\`\`javascript
function somar(a, b) {
  return a + b;
}

let resultado = somar(10, 5);
console.log(resultado); // Imprime 15
\`\`\`

---

### 🔍 As 3 partes essenciais
1. **Nome da Função**: identifica a ação (ex: \`atacar\`, \`curarHeroi\`).
2. **Parâmetros**: dados de entrada que a função precisa (ex: \`a, b\`).
3. **\`return\`**: a resposta ou valor final que a função devolve para quem a chamou.
        `,
        quiz: {
          pergunta: 'Qual palavra-chave usamos para que uma função devolva um valor?',
          opcoes: [
            { texto: 'send', correta: false, feedback: 'send não é comando de retorno em JavaScript.' },
            { texto: 'return', correta: true, feedback: 'Exato! O return devolve o resultado da execução.' },
            { texto: 'give', correta: false, feedback: 'give não existe na sintaxe de JS.' },
            { texto: 'output', correta: false, feedback: 'output não é palavra reservada de retorno.' }
          ]
        }
      },

      videos: [
        {
          id: 'js-v5',
          titulo: 'Funções em JavaScript: Parâmetros, Retorno e Escopo',
          autor: 'Programmer\'s Quest Academy',
          duracao: '09:00',
          url: 'https://www.youtube.com/watch?v=MCZX_7_U4r8',
          descricao: 'Aprenda a modularizar códigos, passar argumentos e receber valores com return.',
          ehPadrao: true
        }
      ],

      desafio: {
        titulo: 'Desafio: Função de Ataque',
        descricao: 'Crie uma função chamada "calcularDano" que recebe dois parâmetros: "forca" e "arma". A função deve retornar a soma dos dois. Em seguida, chame a função com os valores 15 e 10 e imprima o resultado com console.log.',
        codigoInicial: `// Crie a função calcularDano(forca, arma)\n// Chame calcularDano(15, 10) e imprima o resultado\n\n`,
        solucao: `function calcularDano(forca, arma) {\n  return forca + arma;\n}\nconsole.log(calcularDano(15, 10));`,
        dica: 'Defina: function calcularDano(forca, arma) { return forca + arma; } e depois console.log(calcularDano(15, 10));',
        xp: 160,
        validar: (output, code) => {
          if (output.includes('25')) {
            return { sucesso: true, mensagem: '🎉 Função executada perfeitamente! Dano total: 25!' };
          }
          return { sucesso: false, mensagem: '⚠️ O resultado da soma de 15 + 10 deve ser 25.' };
        }
      },

      exerciciosOpcionais: [
        {
          id: 'opt-js-5-1',
          titulo: 'Poção de Cura Limitada',
          dificuldade: 'Fácil',
          icone: '🧪',
          xp: 70,
          descricao: 'Crie uma função "curar(vidaAtual, cura)" que soma a cura à vida, mas nunca deixa passar de 100. Teste chamando curar(85, 30) e imprima o resultado (deve ser 100).',
          codigoInicial: `function curar(vidaAtual, cura) {\n  let total = vidaAtual + cura;\n  // Se total for maior que 100, retorne 100, senão retorne total\n  \n}\n\nconsole.log(curar(85, 30));\n`,
          solucao: `function curar(vidaAtual, cura) {\n  let total = vidaAtual + cura;\n  if (total > 100) return 100;\n  return total;\n}\nconsole.log(curar(85, 30));`,
          dica: 'Use if (total > 100) return 100; return total;',
          validar: (output, code) => {
            if (output.includes('100')) {
              return { sucesso: true, mensagem: '🎉 Cura aplicada com trava no limite máximo de 100 HP!' };
            }
            return { sucesso: false, mensagem: '⚠️ O valor retornado deve ser 100.' };
          }
        },
        {
          id: 'opt-js-5-2',
          titulo: 'Calculadora de Nível por XP',
          dificuldade: 'Médio',
          icone: '⭐',
          xp: 80,
          descricao: 'Crie uma função "calcularNivel(xp)" que retorna o nível calculado como Math.floor(xp / 100) + 1. Chame com 350 de XP e imprima o nível retornado (deve dar 4).',
          codigoInicial: `function calcularNivel(xp) {\n  // Retorne Math.floor(xp / 100) + 1\n}\n\nconsole.log(calcularNivel(350));\n`,
          solucao: `function calcularNivel(xp) {\n  return Math.floor(xp / 100) + 1;\n}\nconsole.log(calcularNivel(350));`,
          dica: 'Basta retornar Math.floor(xp / 100) + 1.',
          validar: (output, code) => {
            if (output.includes('4')) {
              return { sucesso: true, mensagem: '🎉 Nível 4 calculado com exatidão!' };
            }
            return { sucesso: false, mensagem: '⚠️ O nível esperado para 350 XP é 4.' };
          }
        },
        {
          id: 'opt-js-5-3',
          titulo: 'Gerador de Título Medieval',
          dificuldade: 'Desafiador',
          icone: '👑',
          xp: 90,
          descricao: 'Crie uma função "titular(nome, honra)" que retorna "[Nome], o [Honra]". Exemplo: titular("Geralt", "Destemido") deve retornar "Geralt, o Destemido". Imprima o resultado da chamada.',
          codigoInicial: `function titular(nome, honra) {\n  // Retorne o nome formatado com o título\n}\n\nconsole.log(titular("Geralt", "Destemido"));\n`,
          solucao: `function titular(nome, honra) {\n  return nome + ", o " + honra;\n}\nconsole.log(titular("Geralt", "Destemido"));`,
          dica: 'Junte: return nome + ", o " + honra;',
          validar: (output, code) => {
            if (output.includes('Geralt, o Destemido')) {
              return { sucesso: true, mensagem: '🎉 Título nobiliárquico outorgado com honras!' };
            }
            return { sucesso: false, mensagem: '⚠️ A saída deve ser "Geralt, o Destemido".' };
          }
        }
      ]
    },

    {
      id: 'desafio-final',
      numero: 6,
      titulo: 'Desafio Final — Boss da Trilha',
      subtitulo: 'Projeto integrador de sobrevivência',
      icone: '👑',
      xpModulo: 300,

      aula: {
        titulo: 'Preparação para o Confronto Final',
        tempoLeitura: '4 min',
        conteudo: `
### 🐉 A Câmara do Dragão de Código
Você chegou ao ápice da Trilha de JavaScript!
Aqui combinaremos tudo o que você aprendeu:
1. **Variáveis** para guardar vida, energia e turnos.
2. **Loops** para simular as rodadas do confronto.
3. **Condicionais** para definir vitórias e golpes críticos.
4. **Funções** para encapsular a lógica de combate.

Revise seus conhecimentos e prepare seu editor para a batalha final!
        `,
        quiz: {
          pergunta: 'Em um combate de turnos em programação, qual estrutura usamos para repetir as rodadas até alguém perder?',
          opcoes: [
            { texto: 'Loop while ou for com condição de parada', correta: true, feedback: 'Exato! O loop executa as rodadas enquanto os lutadores estiverem vivos.' },
            { texto: 'Apenas uma instrução console.log', correta: false, feedback: 'console.log apenas imprime mensagens.' },
            { texto: 'Uma variável const', correta: false, feedback: 'Constantes não alteram valores e não repetem blocos.' },
            { texto: 'Comentários de código', correta: false, feedback: 'Comentários não são executados pelo computador.' }
          ]
        }
      },

      videos: [
        {
          id: 'js-v6',
          titulo: 'Construindo Lógica de Jogos em JavaScript',
          autor: 'Programmer\'s Quest Academy',
          duracao: '11:20',
          url: 'https://www.youtube.com/watch?v=b4Xy4e4R8vY',
          descricao: 'Veja como unir variáveis, loops e condicionais para criar mecânicas completas de RPG.',
          ehPadrao: true
        }
      ],

      desafio: {
        titulo: 'O Boss: Acumulador de Mana & Dano',
        descricao: 'Declare uma variável "soma" iniciando em 0. Use um loop for para somar os números de 1 a 10 nela (resultando em 55). Em seguida, use uma condicional: se a soma for maior que 50, imprima "Vitoria: soma 55 maior que 50".',
        codigoInicial: `// 1. Declare soma = 0\n// 2. Loop for de 1 a 10 somando na variável\n// 3. Condicional verificando se soma > 50 e imprimindo a mensagem\n\n`,
        solucao: `let soma = 0;\nfor (let i = 1; i <= 10; i++) {\n  soma += i;\n}\nif (soma > 50) {\n  console.log("Vitoria: soma " + soma + " maior que 50");\n}`,
        dica: 'Lembre-se de somar: soma += i; e na condicional checar if (soma > 50).',
        xp: 250,
        validar: (output, code) => {
          const saidaLower = output.toLowerCase();
          if (saidaLower.includes('55') && (saidaLower.includes('vitoria') || saidaLower.includes('maior'))) {
            return { sucesso: true, mensagem: '👑 VITÓRIA ÉPICA! O Boss da Trilha JavaScript foi derrotado com maestria!' };
          }
          return { sucesso: false, mensagem: '⚠️ Certifique-se de que a soma de 1 a 10 resulta em 55 e a mensagem indica a vitória.' };
        }
      },

      exerciciosOpcionais: [
        {
          id: 'opt-js-6-1',
          titulo: 'Simulador de Dano em Batalha',
          dificuldade: 'Desafiador',
          icone: '⚔️',
          xp: 100,
          descricao: 'Crie uma simulação de 3 turnos: em cada turno o herói causa 25 de dano ao monstro de 70 HP. Ao final dos 3 turnos, imprima "Monstro derrotado!" se o HP do monstro for <= 0.',
          codigoInicial: `let hpMonstro = 70;\n// Use um loop de 1 a 3 subtraindo 25 de hpMonstro a cada volta\n// Ao final verifique se hpMonstro <= 0 e imprima "Monstro derrotado!"\n\n`,
          solucao: `let hpMonstro = 70;\nfor (let i = 1; i <= 3; i++) {\n  hpMonstro -= 25;\n}\nif (hpMonstro <= 0) {\n  console.log("Monstro derrotado!");\n}`,
          dica: 'Três ataques de 25 totalizam 75 de dano, superando os 70 de HP.',
          validar: (output, code) => {
            if (output.includes('Monstro derrotado')) {
              return { sucesso: true, mensagem: '🎉 Monstro derrotado em 3 turnos precisos!' };
            }
            return { sucesso: false, mensagem: '⚠️ A mensagem "Monstro derrotado!" deve ser impressa.' };
          }
        },
        {
          id: 'opt-js-6-2',
          titulo: 'Calculadora de Recompensas de Missão',
          dificuldade: 'Médio',
          icone: '🎁',
          xp: 80,
          descricao: 'Crie uma função "recompensa(estrelas)" que retorna ouro multiplicado: 1 estrela = 100 ouros, 2 estrelas = 250 ouros, 3 estrelas = 500 ouros. Imprima a recompensa para 3 estrelas.',
          codigoInicial: `function recompensa(estrelas) {\n  if (estrelas === 1) return 100;\n  if (estrelas === 2) return 250;\n  if (estrelas === 3) return 500;\n  return 0;\n}\nconsole.log("Ouro: " + recompensa(3));\n`,
          solucao: `function recompensa(estrelas) {\n  if (estrelas === 1) return 100;\n  if (estrelas === 2) return 250;\n  if (estrelas === 3) return 500;\n  return 0;\n}\nconsole.log("Ouro: " + recompensa(3));`,
          dica: 'Chame recompensa(3) e imprima o resultado.',
          validar: (output, code) => {
            if (output.includes('500')) {
              return { sucesso: true, mensagem: '🎉 Recompensa máxima resgatada: 500 ouros!' };
            }
            return { sucesso: false, mensagem: '⚠️ O valor esperado para 3 estrelas é 500.' };
          }
        }
      ]
    }
  ]
};
