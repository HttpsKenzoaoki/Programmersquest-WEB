```markdown
# Programmer's Quest — Plataforma Educacional Gamificada

## 1. Identificação do Projeto

- **Nome do projeto:** Programmer's Quest
- **Instituição:** Etec Bento Quirino
- **Curso:** Desenvolvimento de Sistemas — AMS
- **Integrantes:**
  - Maria Beatriz Nascimento Alves — RM: 20240065
  - Wiliam Kenzo Aoki — RM: 20240228

---

## 2. Descrição do Projeto

O **Programmer's Quest** é uma plataforma educacional gamificada desenvolvida para tornar o aprendizado de lógica de programação mais dinâmico, interativo e acessível aos alunos da **Etec Bento Quirino**.

A proposta surgiu da necessidade de incentivar o interesse dos estudantes pelo conteúdo de programação e reduzir as dificuldades enfrentadas no início da jornada no curso de Desenvolvimento de Sistemas.

Utilizando elementos de RPG (Role-Playing Game), a aplicação transforma o processo de aprendizagem em uma jornada prática na qual os alunos cumprem missões, resolvem desafios de código, respondem questionários e acompanham sua evolução por meio de pontos de experiência (XP) e níveis. Além disso, a plataforma oferece suporte para que professores acompanhem o desempenho e as atividades das turmas.

---

## 3. Objetivos

O objetivo principal do **Programmer's Quest** é facilitar e estimular o aprendizado de lógica de programação por meio de uma experiência interativa e gamificada.

### Objetivos Específicos
- Tornar o aprendizado de programação mais atrativo e interativo.
- Incentivar a participação e o engajamento dos alunos nas atividades propostas.
- Desenvolver o raciocínio lógico e a capacidade de resolução de problemas.
- Disponibilizar desafios práticos de código e questionários para fixação do conteúdo.
- Permitir que os estudantes acompanhem seu progresso e desempenho em tempo real.
- Fornecer aos professores recursos para monitorar a evolução das turmas.

### Resultados Esperados
Aumentar o interesse e o engajamento dos estudantes pela programação, contribuir para a compreensão dos conceitos fundamentais e proporcionar uma experiência de aprendizagem mais organizada, motivadora e acessível.

---

## 4. Metodologia

O projeto foi desenvolvido de forma **incremental**, permitindo implementar, integrar e validar cada funcionalidade progressivamente:

1. **Identificação do problema:** levantamento das dificuldades de engajamento e aprendizagem de lógica de programação na Etec Bento Quirino.
2. **Planejamento:** definição da arquitetura, funcionalidades, trilhas de aprendizagem e mecânicas de gamificação.
3. **Desenvolvimento do frontend:** criação das interfaces e fluxos de navegação com Next.js, React e JavaScript.
4. **Desenvolvimento do backend:** construção da API em NestJS para regras de negócio e comunicação com os serviços.
5. **Integração de serviços:** configuração do Firebase Authentication para controle de acesso e do banco de dados para persistência das informações.
6. **Implementação das funcionalidades:** construção de autenticação, dashboard, mapa de missões, trilhas, questionários e desafios práticos com editor de código.
7. **Testes e validação:** verificação de rotas, autenticação, responsividade e comunicação entre frontend, backend e banco de dados.

---

## 5. Tecnologias Utilizadas

### Frontend
- **Next.js 16:** framework React para estruturação e roteamento da aplicação web.
- **React 19:** biblioteca para construção de interfaces e componentes reutilizáveis.
- **JavaScript:** linguagem utilizada na implementação das funcionalidades do frontend.
- **Tailwind CSS 4:** framework utilitário para estilização e responsividade.
- **Monaco Editor:** editor de código integrado para resolução dos desafios práticos.

### Backend
- **NestJS:** framework Node.js utilizado na construção da API REST.
- **Node.js (v20+):** ambiente de execução JavaScript no servidor.

### Banco de Dados e Autenticação
- **Firebase Authentication:** gerenciamento de cadastro, login, recuperação de senha e tokens de acesso (e-mail e senha).
- **Firebase Database:** armazenamento e gerenciamento dos dados de usuários, tarefas, missões e progresso.

### Inteligência Artificial (IA)
Durante o desenvolvimento, ferramentas de Inteligência Artificial foram utilizadas como apoio técnico à equipe:
- **Claude (Anthropic):** suporte à programação, revisão de código, diagnóstico de erros e estruturação da implementação.
- **Gemini (Google):** apoio na resolução de dúvidas técnicas, refinamento de funcionalidades e documentação.

*Nota: As ferramentas de IA atuaram como suporte ao desenvolvimento; toda a implementação, integração e validação final foi conduzida pela equipe.*

---

## 6. Aplicação Online e Ambiente de Implementação

- **Aplicação online (Deploy):** https://programmersquest-web.vercel.app/
- **Repositório GitHub:** https://github.com/HttpsKenzoaoki/Programmersquest-WEB

### Ambiente de Implementação e Infraestrutura
- **Plataforma de hospedagem (Deploy):** Vercel (hospedagem e entrega contínua do frontend).
- **Tecnologias e linguagens:** Next.js 16, React 19, JavaScript, Tailwind CSS 4, Monaco Editor (frontend) e Node.js com NestJS (backend).
- **Ambiente de execução:** Node.js 20 ou superior.
- **Infraestrutura:** aplicação web hospedada na Vercel comunicando-se via HTTPS com a API backend (NestJS) e os serviços em nuvem do Firebase.

### Serviços Externos e Integrações
- **Vercel:** build automatizado e disponibilização pública da aplicação web.
- **Firebase Authentication:** emissão e validação de tokens de identificação (`Authorization: Bearer`) para rotas protegidas.
- **Firebase Database:** persistência e sincronização de dados da plataforma.
- **API Programmer's Quest:** processamento das requisições de autenticação (`POST /auth/login`, `GET /auth/me`), tarefas (`GET /tarefas?turmaId=`) e progresso (`GET /progresso?alunoId=`).

---

## 7. Funcionalidades Principais

| Funcionalidade | Descrição |
|---|---|
| **Landing Page** | Apresentação inicial da plataforma e proposta educacional. |
| **Cadastro e Login** | Criação de contas e autenticação segura via Firebase. |
| **Recuperação de Senha** | Fluxo para redefinição de acesso à conta. |
| **Dashboard** | Painel com perfil do aluno, XP acumulado, nível, tarefas e progresso. |
| **Mapa de Missões** | Navegação visual pelas etapas da jornada de aprendizagem. |
| **Trilhas de Aprendizagem** | Organização estruturada dos conteúdos de programação. |
| **Questionários** | Exercícios objetivos para avaliação de conhecimentos. |
| **Desafios Práticos** | Resolução de exercícios de código diretamente no Monaco Editor. |
| **Gamificação** | Sistema de recompensas em XP e progressão de níveis. |

---

## 8. Executando o Projeto Localmente

### Pré-requisitos
- Node.js 20 ou superior e npm.
- Projeto configurado no Firebase com Authentication habilitado.
- API Programmer's Quest em execução.

### Passo a passo

1. Clone o repositório:
```bash
git clone https://github.com/HttpsKenzoaoki/Programmersquest-WEB.git

```

2. Acesse a pasta do projeto e instale as dependências:

```bash
cd Programmer's-Quest-WEB
npm install

```

3. Crie um arquivo `.env.local` na raiz do projeto (este arquivo é ignorado pelo `.gitignore`):

```env
NEXT_PUBLIC_API_URL=http://localhost:3000

NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=...

```

4. Inicie o servidor de desenvolvimento:

```bash
npm run dev

```

A aplicação estará disponível em `http://localhost:3000`.

### Scripts Disponíveis

```bash
npm run dev      # Inicia o ambiente de desenvolvimento
npm run build    # Gera o build de produção
npm run start    # Executa o build de produção
npm run lint     # Executa a verificação de código

```

---

## 9. Estrutura de Pastas

```text
src/
├── app/
│   ├── dashboard/
│   ├── login/
│   ├── cadastro/
│   ├── missoes/
│   ├── aprendizado/
│   └── trilhas/
├── components/
│   └── RequireAuth.jsx
└── lib/
    ├── firebase.js
    ├── api.js
    └── auth.js

```

---

## 10. Considerações Finais

O **Programmer's Quest** propõe uma abordagem prática e motivadora para apoiar o ensino de lógica de programação na Etec Bento Quirino, combinando gamificação, desafios práticos e acompanhamento pedagógico para fortalecer o raciocínio lógico e a autonomia dos estudantes.

