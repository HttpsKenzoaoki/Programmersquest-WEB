# Programmer's Quest — WEB

Frontend do **Programmer's Quest**, um jogo educativo gamificado para as ETECs: alunos embarcam em uma jornada de RPG aprendendo lógica de programação — resolvem missões (desafios de código com editor Monaco, quizzes e exercícios), ganham XP e sobem de nível. Professores acompanham turmas e tarefas pelo painel.

Construído com **Next.js (App Router)** e **React**, com autenticação via **Firebase Auth** e integração com a API `Programmer's Quest` (NestJS).

## Stack

- **Next.js 16** (App Router) + **React 19** (JavaScript)
- **Firebase** (client SDK) — autenticação (e-mail/senha)
- **@monaco-editor/react** — editor de código dos desafios
- **Tailwind CSS 4** + CSS por página (tema RPG)

## Requisitos

- Node.js 20+
- Um projeto Firebase com Authentication habilitado (e-mail/senha)
- A API `Programmer's Quest` rodando (ver repositório `Programmersquest-API`)

## Instalação

```bash
npm install
```

## Configuração

Crie um arquivo `.env.local` na raiz com as credenciais **públicas** do seu app Firebase (Console Firebase > Configurações do projeto > Seus apps) e a URL da API:

```env
# URL da API backend
NEXT_PUBLIC_API_URL=http://localhost:3000

# Configuração pública do Firebase (client SDK)
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=...
```

> `.env.local` está no `.gitignore` e não deve ser versionado.

## Executando

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000). Para o login funcionar, crie um usuário pelo backend (`node scripts/criar-usuario.mjs` na API) ou pelo cadastro.

## Rotas

| Rota | Descrição |
|---|---|
| `/` | Landing page |
| `/login` | Login (Firebase Auth + validação na API) |
| `/cadastro` | Cadastro de usuário |
| `/login/recuperar-senha` | Recuperação de senha |
| `/dashboard` | Painel do herói: perfil, XP, tarefas da turma e progresso |
| `/missoes` | Mapa de missões (fases da trilha) |
| `/aprendizado` | Trilha de conhecimento |
| `/trilhas/primeiro-codigo` | Lição 1 (quiz) |
| `/trilhas/primeiro-desafio` | Desafio prático 1 (editor Monaco) |
| `/trilhas/variaveis` | Lição 2 (quiz) |
| `/trilhas/variaveis-desafio` | Desafio prático 2 (editor Monaco) |

## Estrutura de pastas

```
src/
├── app/            # Páginas (App Router)
│   ├── dashboard/
│   ├── login/
│   ├── cadastro/
│   ├── missoes/
│   ├── aprendizado/
│   └── trilhas/
├── components/
│   └── RequireAuth.jsx   # Guard de rotas autenticadas
└── lib/
    ├── firebase.js       # Inicialização do Firebase
    ├── api.js            # Wrapper HTTP com Bearer token (Firebase idToken)
    └── auth.js           # Login/logout/cadastro e hooks de sessão
```

## Integração com a API

- O **login** autentica no Firebase (`signInWithEmailAndPassword`) e valida o perfil em `POST /auth/login`, guardando o perfil localmente.
- Todas as chamadas usam um **idToken fresco** (`auth.currentUser.getIdToken()`) no header `Authorization: Bearer <token>`.
- O **dashboard** carrega dados reais: `GET /auth/me` (perfil), `GET /tarefas?turmaId=` e `GET /progresso?alunoId=` (progresso por tarefa).

## Estado atual

Login, guard de rotas e dashboard estão integrados à API. Lições, desafios de código, mapa de missões, cadastro completo e painel do professor ainda dependem de integração — o plano detalhado está em [`PLANO-INTEGRACAO.md`](./PLANO-INTEGRACAO.md).

## Scripts

```bash
npm run dev      # desenvolvimento
npm run build    # build de produção
npm run start    # roda o build
npm run lint     # eslint
```
