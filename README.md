# Programmer's Quest — Plataforma Educacional Gamificada

## 1. Identificação do Projeto

**Nome do projeto:** Programmer's Quest

**Integrantes:**
- Maria Beatriz Nascimento Alves — RM: 20240065
- Wiliam Kenzo Aoki — RM: 20240228

**Instituição:** Etec Bento Quirino

**Curso:** Desenvolvimento de Sistemas — AMS

---

## 2. Descrição do Projeto

O **Programmer's Quest** é uma plataforma educacional gamificada desenvolvida com o objetivo de tornar o aprendizado de lógica de programação mais dinâmico, interativo e acessível aos alunos da Etec Bento Quirino.

A proposta surgiu a partir da necessidade de incentivar o interesse dos estudantes pelo conteúdo de programação, considerando as dificuldades encontradas durante o aprendizado de conceitos fundamentais, principalmente por alunos que estão iniciando sua jornada na área de Desenvolvimento de Sistemas.

A aplicação utiliza elementos de RPG (Role-Playing Game), transformando o processo de aprendizagem em uma jornada na qual os estudantes podem realizar missões, resolver desafios de programação, responder questionários e acompanhar sua evolução.

Os alunos acumulam pontos de experiência (XP), avançam de nível e desbloqueiam novas etapas de aprendizagem. Além disso, a plataforma disponibiliza recursos para que professores acompanhem o desenvolvimento dos estudantes e as atividades propostas.

---

## 3. Objetivos

O principal objetivo do Programmer's Quest é facilitar e estimular o aprendizado de lógica de programação por meio de uma experiência interativa e gamificada.

Entre os objetivos específicos, destacam-se:

- Tornar o aprendizado de programação mais atrativo e interativo.
- Incentivar a participação e o engajamento dos alunos nas atividades.
- Desenvolver o raciocínio lógico e a capacidade de resolução de problemas.
- Disponibilizar desafios práticos e questionários para reforçar o conteúdo estudado.
- Permitir que os estudantes acompanhem seu progresso e desempenho.
- Oferecer aos professores recursos para acompanhar as atividades e a evolução das turmas.

**Resultados esperados:** aumentar o interesse dos alunos pela programação, contribuir para a compreensão dos conteúdos e proporcionar uma experiência de aprendizagem mais organizada, motivadora e acessível.

---

## 4. Metodologia

O desenvolvimento do projeto foi organizado em etapas:

1. **Identificação do problema:** análise da necessidade de tornar o aprendizado de lógica de programação mais dinâmico e motivador para os estudantes da Etec Bento Quirino.
2. **Planejamento:** definição da proposta da plataforma, funcionalidades, organização das trilhas de aprendizagem e elementos de gamificação.
3. **Desenvolvimento do frontend:** criação das interfaces e páginas utilizando Next.js, React e JavaScript.
4. **Desenvolvimento do backend:** implementação da API responsável pelo processamento das informações e comunicação entre o frontend e os serviços da aplicação.
5. **Integração dos serviços:** conexão com Firebase Authentication para autenticação dos usuários e Firebase para gerenciamento e armazenamento de dados.
6. **Implementação das funcionalidades:** desenvolvimento de login, cadastro, dashboard, missões, trilhas de aprendizagem, questionários e desafios práticos.
7. **Testes e validação:** verificação das funcionalidades, navegação, autenticação e comunicação entre os componentes da aplicação.

A metodologia adotada foi baseada no desenvolvimento incremental, permitindo implementar e testar as funcionalidades progressivamente.

---

## 5. Tecnologias Utilizadas

### 5.1 Frontend

- **Next.js 16:** framework utilizado para estruturação e desenvolvimento da aplicação web.
- **React 19:** biblioteca utilizada para construção das interfaces e componentes.
- **JavaScript:** linguagem utilizada na implementação das funcionalidades.
- **Tailwind CSS 4:** ferramenta utilizada para estilização e organização visual das interfaces.
- **Monaco Editor:** editor de código integrado à plataforma para realização dos desafios práticos.

### 5.2 Backend

- **NestJS:** framework utilizado para desenvolvimento da API responsável pela comunicação entre o frontend e os serviços da aplicação.
- **Node.js:** ambiente de execução utilizado no backend.

### 5.3 Banco de Dados e Autenticação

- **Firebase:** plataforma utilizada para gerenciamento dos dados e serviços de autenticação da aplicação.
- **Firebase Authentication:** serviço responsável pela autenticação dos usuários por meio de e-mail e senha.
- **Firebase Database:** utilizado para armazenamento e gerenciamento das informações necessárias ao funcionamento da plataforma.

### 5.4 Inteligência Artificial (IA)

Durante o planejamento e desenvolvimento do projeto, foram utilizadas ferramentas de Inteligência Artificial como apoio às atividades técnicas:

- **Claude (Anthropic):** utilizado como ferramenta de apoio à programação, análise de código, identificação de erros e organização da implementação.
- **Gemini (Google):** utilizado como ferramenta de apoio à resolução de dúvidas técnicas, desenvolvimento e aprimoramento de funcionalidades.

As ferramentas foram utilizadas como suporte ao desenvolvimento, enquanto a implementação, integração e validação das funcionalidades foram realizadas pela equipe.

---

## 6. Aplicação Online e Ambiente de Implementação

**Link da aplicação online:** [INSERIR LINK DO DEPLOY NA VERCEL]

**Repositório GitHub:** [INSERIR LINK DO REPOSITÓRIO]

### 6.1 Ambiente de Implementação

- **Hospedagem (deploy):** Vercel, responsável pela publicação e disponibilização online da aplicação frontend.
- **Frontend:** Next.js 16, React 19 e JavaScript.
- **Backend:** Node.js e NestJS.
- **Banco de dados:** Firebase.
- **Autenticação:** Firebase Authentication.
- **Estilização:** Tailwind CSS 4 e CSS.
- **Editor de código:** Monaco Editor.
- **Ambiente de execução:** Node.js 20 ou superior.
- **Infraestrutura:** aplicação web hospedada na Vercel, integrada à API backend e aos serviços Firebase.

### 6.2 Serviços Externos e Integrações

- **Vercel:** plataforma utilizada para hospedagem e disponibilização online do frontend.
- **Firebase Authentication:** responsável pela autenticação e gerenciamento dos usuários.
- **Firebase:** utilizado para gerenciamento e armazenamento de dados.
- **API Programmer's Quest:** responsável pelo processamento das requisições e comunicação entre frontend e backend.
- **Claude e Gemini:** ferramentas de Inteligência Artificial utilizadas como apoio durante o desenvolvimento.

---

## 7. Funcionalidades da Aplicação

| Funcionalidade | Descrição |
|---|---|
| Landing Page | Apresentação da plataforma. |
| Cadastro | Criação de contas de usuários. |
| Login | Autenticação dos estudantes. |
| Recuperação de senha | Recuperação do acesso à conta. |
| Dashboard | Visualização do perfil, XP, tarefas e progresso. |
| Mapa de missões | Navegação pelas etapas da jornada de aprendizagem. |
| Trilhas de aprendizagem | Organização dos conteúdos educacionais. |
| Questionários | Avaliação dos conhecimentos adquiridos. |
| Desafios práticos | Resolução de exercícios utilizando o editor Monaco. |
| Gamificação | Acúmulo de XP e evolução dos níveis. |

---

## 8. Executando o Projeto Localmente

### 8.1 Requisitos

- Node.js 20 ou superior.
- npm.
- Projeto Firebase com Authentication habilitado.
- API Programmer's Quest em funcionamento.

### 8.2 Instalação

Clone o repositório:

```bash
git clone URL_DO_REPOSITORIO
```

Acesse a pasta do projeto:

```bash
cd Programmer's-Quest-WEB
```

Instale as dependências:

```bash
npm install
```

### 8.3 Configuração das Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto:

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

**Observação:** o arquivo `.env.local` está incluído no `.gitignore` e não deve ser enviado ao GitHub.

### 8.4 Executar a Aplicação

```bash
npm run dev
```

A aplicação ficará disponível em:

http://localhost:3000

### 8.5 Scripts Disponíveis

```bash
npm run dev      # Ambiente de desenvolvimento
npm run build    # Compilação para produção
npm run start    # Execução da versão de produção
npm run lint     # Verificação de código
```

---

## 9. Estrutura do Projeto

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

## 10. Integração com a API

A aplicação frontend realiza comunicação com a API Programmer's Quest, desenvolvida utilizando NestJS.

Entre as principais integrações estão:

- Autenticação dos usuários por meio do Firebase Authentication.
- Validação do perfil do usuário por meio da rota `POST /auth/login`.
- Consulta dos dados do usuário autenticado por meio de `GET /auth/me`.
- Consulta das tarefas da turma por meio de `GET /tarefas?turmaId=`.
- Consulta do progresso dos estudantes por meio de `GET /progresso?alunoId=`.

As requisições autenticadas utilizam o token de identificação do Firebase no cabeçalho `Authorization: Bearer`.

---

## 11. Considerações Finais

O Programmer's Quest busca contribuir para a melhoria da experiência de aprendizagem dos estudantes da Etec Bento Quirino, utilizando tecnologia e gamificação como ferramentas de apoio à educação.

Por meio de missões, desafios e acompanhamento de progresso, a plataforma propõe uma maneira mais interativa de aprender lógica de programação, incentivando o desenvolvimento do raciocínio lógico, a autonomia e o interesse dos estudantes pela área de tecnologia.
