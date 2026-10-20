# Plano de Integração Frontend ↔ Backend — Programmer's Quest

> Documento gerado em 2026-08-10. Base: inventário completo do frontend (`Programmersquest-WEB`)
> e da API (`Programmersquest-API`, porta 3000, CORS aberto).

---

## 1. Situação atual

**Já integrado:**
- Firebase client SDK inicializado (`src/lib/firebase.js`).
- Wrapper HTTP com Bearer token fresco (`src/lib/api.js`).
- Camada de autenticação (`src/lib/auth.js`): login real (Firebase → `POST /auth/login`), logout, hooks.
- Login (`/login`) funcionando de verdade.
- Guard `RequireAuth` aplicado **somente** no `/dashboard`.
- Dashboard com perfil, tarefas da turma e progresso reais (sem XP ganho na UI ainda).

**Ainda é mockup / não integrado:**
- Cadastro, recuperar senha, landing, missões, aprendizado, trilhas (2 lições + 2 desafios Monaco).
- Páginas `/inventario`, `/ranking`, `/configuracoes` **não existem** (404).
- Rotas de missões apontam para páginas inexistentes (`/trilhas/loops`, `/condicionais`, `/funcoes`, `/desafio-final`).
- `src/lib/api.js` tem funções prontas mas **nunca usadas**: `me`, `getUsuario`, `listarTurmas`, `getProgresso`, `getConceito`, `executarTarefa`.
- `useAuthGuard` (em `lib/auth.js`) está definido e **nunca usado**; existe duplicação com `RequireAuth`.

---

## 2. Infraestrutura transversal (fazer primeiro)

### 2.1 Padronizar proteção de rotas
- Decidir entre **um** mecanismo: ou `RequireAuth` (render-prop) ou `useAuthGuard` (hook). Recomendado: manter `RequireAuth` e remover `useAuthGuard`, ou transformar `RequireAuth` num wrapper que usa `useAuthGuard` internamente.
- Aplicar em **todas** as páginas autenticadas: `/dashboard`, `/missoes`, `/aprendizado`, `/trilhas/*`, `/inventario`, `/ranking`, `/configuracoes`.
- Considerar **redirecionar `/` e `/login`** para `/dashboard` se já estiver logado (evita tela duplicada).
- Criar `src/app/loading.js` e `src/app/error.js` globais para estados de carregamento/erro consistentes (hoje o "Carregando..." é inline no `RequireAuth`).

### 2.2 Estado global do perfil
- Hoje o perfil fica em `localStorage` (`pq_user`) e é recarregado por página via `me()`.
- Recomendado: **React Context** (`PerfilProvider`) que carrega `me()` uma vez e expõe `perfil`, `refreshPerfil()`, `logout()`. Evita `me()` disparado em cada página e mantém nível/XP atualizados após execução de código.
- Regra: sempre atualizar o perfil local após `POST /execucao` (o `xpTotal` e `nivel` mudam no backend).

### 2.3 Novas funções em `src/lib/api.js`
Faltam wrappers para consumir o contrato completo da API (módulos `users`, `turmas`, `tarefas`, `progresso`, `configuracoes`):

```js
// Users
criarUsuario(dados)            // POST /users            (professor)
listarUsuarios()               // GET  /users            (professor)
atualizarUsuario(uid, dados)   // PATCH /users/:uid      (dono|professor)
removerUsuario(uid)            // DELETE /users/:uid

// Turmas
criarTurma(dados)              // POST /turmas           (professor)
getTurma(turmaId)              // GET  /turmas/:turmaId
atualizarTurma(turmaId, dados) // PATCH /turmas/:turmaId (professor)
removerTurma(turmaId)          // DELETE /turmas/:turmaId

// Tarefas
criarTarefa(dados)             // POST /tarefas          (professor)
getTarefa(tarefaId)            // GET  /tarefas/:tarefaId
atualizarTarefa(id, dados)     // PATCH /tarefas/:id     (professor)
removerTarefa(id)              // DELETE /tarefas/:id    (professor)

// Progresso
criarProgresso(dados)          // POST /progresso        (dono|professor)
getProgressoComposto(pid)      // GET  /progresso/:progressoId
atualizarProgresso(pid, dados) // PATCH /progresso/:progressoId

// Configurações
getConfiguracoes(turmaId)      // GET  /configuracoes/:turmaId
atualizarEscala(turmaId, dto)  // PATCH /configuracoes/:turmaId (professor)
```

### 2.4 Tratamento de erros
- O wrapper já lança `{ status, data }`. Padronizar: mensagens amigáveis por status (401 → login, 403 → permissão, 404 → não existe, 409 → já existe, 400 → validação).
- Exibir os erros do backend direto quando forem legíveis (`data.message` é string ou array).

### 2.5 Limpeza
- Remover `index.html` estático da raiz (32 KB, resquício do Vite; não é usado pelo Next).
- Unificar `useAuthGuard`/`RequireAuth` (item 2.1).
- Sidebar/headers: trocar valores fixos ("Level 14", "Mana 450/500") por dados reais do perfil (nível, XP). **Mana não existe no backend** — remover ou substituir por streak/XP.

---

## 3. Detalhamento por página

### 3.1 Landing `/` (page.js)
- Não precisa de dados do backend. Mudanças opcionais:
  - Se autenticado, botão "Inicie Sua Jornada" → `/dashboard`; senão → `/login`.
  - Ajustar texto "NÍVEL 42: ARCANO JÚNIOR" (dados fixos) — é marketing, pode ficar.
  - Vincular o segundo botão "Conhecer o Mapa" → `/missoes`.
- Prioridade: baixa.

### 3.2 Login `/login` (page.js)
- **Quase pronto.** Faltam:
  - Botões Google/GitHub (hoje `disabled`) — só se o backend aceitar providers OAuth (hoje **não** tem fluxo); manter desabilitado ou remover.
  - Após login, se o perfil não existir no backend (404 no `loginApi`), redirecionar para `/cadastro` com o e-mail pré-preenchido (hoje só mostra erro).
  - Link "Retornar ao Grimório" (recuperar senha) aponta para `/login/recuperar-senha` — funciona, só falta implementar a página.
- Prioridade: alta (é a porta de entrada).

### 3.3 Cadastro `/cadastro` (page.js)
- **Hoje: formulário morto** (Server Component sem `onSubmit`).
- Precisa virar `'use client'` e:
  1. `createUserWithEmailAndPassword` (Firebase) → usuário autenticado.
  2. Obter `idToken` e chamar `POST /auth/register` com `{ idToken, nome, rm, role, turmaId }`.
  3. Campos necessários: nome, RM (valida `^\d{1,6}$`), role (aluno/professor), turma (seletor vindo de `GET /turmas`).
  4. Após registro → redirecionar `/dashboard`.
  5. Usar `salvarPerfil()` para não depender de novo login (o claim de role pode levar a um re-login — ver seção 6).
- **ATENÇÃO (decisão pendente):** auto-registro com `role: professor` permite qualquer um se cadastrar como professor (escalada de privilégio). Recomendações: (a) cadastro cria só `aluno`; professor continua manual via script; (b) exigir código de convite para professor; (c) manter registro manual como está. **Decidir antes de implementar.**
- Prioridade: alta (sem isso, usuário novo não entra).

### 3.4 Recuperar senha `/login/recuperar-senha` (page.js)
- Hoje é formulário estático.
- Implementar com **Firebase**: `sendPasswordResetEmail(auth, email)` (adicionar em `lib/auth.js`). Não existe endpoint próprio na API.
- Mostrar estado de sucesso/erro. Link de volta ao login.
- Prioridade: média.

### 3.5 Dashboard `/dashboard` (page.js)
- **Já usa dados reais.** Melhorias:
  - **Ir para a trilha**: o botão de cada tarefa hoje abre um popup; deve navegar para a rota da lição/desafio correspondente à tarefa (ver seção 5 — definir vínculo tarefa ↔ rota).
  - Mostrar **conceito** (`getConceito(perfil.turmaId, melhorNota)`) e XP ganho por tarefa no card/popup (dados já vêm de `progresso`).
  - Exibir `linguagem`/`tipo` de forma amigável no popup.
  - Aviso visual de tarefa **bloqueada por prazo** (status `bloqueada`).
  - Botão "Sair" já existe; manter.
  - Sidebar/hero: trocar valores fixos por reais (já usa `perfil`, ok). Considerar remover barra de "Trilha" com percentual hardcoded.
- Prioridade: alta (página principal; popup já é quase um "abrir tarefa").

### 3.6 Missões `/missoes` (page.js)
- Hoje: mapa hardcoded com 6 fases, perfil fixo ("Level 14"), contador "3/8" fixo, rotas para páginas inexistentes.
- Reintegrado, precisa:
  - **Vínculo fase ↔ tarefa real.** O backend só tem `tarefas` (por turma). Mapear cada fase do mapa para uma `tarefaId` (ex.: tabela `{ fase, tarefaId }` no frontend, ou novo campo `fase`/`ordem` na tarefa no backend — **decisão na seção 5**).
  - Estado da fase derivado do progresso: `concluida` (status `concluida`), `atual` (primeira `disponivel`/`em-andamento`), `bloqueada` (demais ou sem progresso).
  - Contador de fases concluídas e % real (do progresso).
  - Perfil real na sidebar (nível, XP, streak).
  - Botões: fase bloqueada → feedback sem `alert()` cru (usar estado visual); concluída/atual → navegar para a rota da fase.
  - Criar as rotas inexistentes: `/trilhas/loops`, `/trilhas/condicionais`, `/trilhas/funcoes`, `/trilhas/desafio-final` (ou remover essas fases do mapa).
- Prioridade: alta.

### 3.7 Aprendizado `/aprendizado` (page.js)
- Hoje: cards e trilha de 7 módulos **hardcoded**, botões sem ação.
- **Gap de backend:** não existe módulo de "conteúdo/lições" nem "progresso por tópico" na API. O conteúdo das aulas vive no frontend.
- Opções (decisão pendente, seção 5):
  - (a) **Continuar conteúdo no frontend** e derivar o "concluído/bloqueado" dos módulos a partir do progresso das tarefas vinculadas (mais simples);
  - (b) criar módulo `conteudos`/`licoes` no backend (titulo, tipo, ordem, tarefaId relacionada).
- Em ambos: usar perfil real; "Revisar/Continuar" navega para a lição correspondente.
- Prioridade: média.

### 3.8 Lições (quiz) `/trilhas/primeiro-codigo` e `/trilhas/variaveis`
- Hoje: conteúdo estático + quiz de 1 pergunta com `alert()`.
- **Gap de backend:** não existe endpoint de quiz. As perguntas são do frontend.
- Integração real possível:
  - Marcar a lição como concluída ao acertar o quiz (criar/atualizar `progresso` da tarefa da fase — ex.: `POST /progresso` ou `PATCH`).
  - Ou adicionar suporte a `tipo: 'quiz'` no backend com `testCases` de múltipla escolha (a API já aceita `tipo: 'quiz'` mas não valida alternativas — precisa de modelagem nova).
- Feedback do quiz sem `alert()` (estado inline).
- Prioridade: média.

### 3.9 Desafios (Monaco) `/trilhas/primeiro-desafio` e `/trilhas/variaveis-desafio`
- Hoje: **tudo simulado** (`setTimeout` + `string.includes`), sem chamar a API, sem salvar progresso, recompensa fixa "+150 XP".
- Reintegrado, precisa:
  1. Carregar a **tarefa real** da fase (`GET /tarefas/:tarefaId`) → usar `descricao`, `linguagem`, `tipo`, `scaffoldCode`, `testCases`.
  2. **Linguagem do Monaco**: mapear `linguagem` da tarefa → `language` do editor (`c`, `javascript`, `python`, `plaintext` p/ portugol).
  3. `scaffoldCode` como código inicial; placeholder `// SEU CODIGO AQUI` (o backend substitui na execução).
  4. Botão "Executar" → `executarTarefa(tarefaId, codigo)` **de verdade**:
     - Estado `carregando` enquanto executa; desabilitar botão.
     - Exibir `errosComuns` (regras estáticas), `erroExecucao` (compilação/timeout), `testes` (cada: input, esperado, obtido, passou).
     - Exibir `nota`, conceito via `getConceito(turmaId, nota)`, `aprovada` e `xpGanho`.
     - Atualizar o perfil local/global (`xpTotal`, `nivel`) e o progresso exibido.
  5. **Mensagem de sucesso real** (só quando `aprovada === true` e nota ≥ 60), com valores reais de XP, não os fixos "+150 XP".
  6. "Ver solução" (variaveis-desafio) pode continuar local, mas só preencher o editor.
  7. "Próximo Nível" → voltar ao mapa (e o mapa já refletirá o progresso real).
- Prioridade: **alta — é o coração do produto (codar + avaliar).**

### 3.10 Nova Trilha JavaScript (Execução no Cliente)
- **Status atual**: Implementada 100% no frontend (6 lições, 6 desafios). A execução do código é feita no navegador usando um sandbox (Web Worker em `jsRunner.js`), sem precisar de backend como no caso do C (Piston).
- **O que falta para integrar com o backend:**
  1. **Salvar Progresso (XP e Nível)**: Mesmo rodando no navegador, o frontend precisará chamar a API (`POST /progresso` ou similar) quando o aluno passar nos testes locais para registrar a conclusão da tarefa, ganhar o XP (ex: +200) e atualizar o nível no banco de dados.
  2. **Cadastro das Tarefas JS**: O backend precisa suportar o cadastro de tarefas da linguagem `javascript`. O DTO da tarefa no backend deve definir um `tipo_execucao: 'client'` (ou inferir pela linguagem) para que o frontend saiba que deve validar localmente e o backend não tente mandar para o Piston.
  3. **Validação de Confiança (Opcional)**: Como a validação ocorre no cliente, um usuário mal-intencionado poderia forjar a chamada de conclusão para ganhar XP. O backend pode:
     - Aceitar as chamadas do cliente (modelo "trust the client" — mais simples, bom para MVP).
     - Ou receber o código JS enviado pelo frontend e re-validar no backend (requer um mini sandbox JS no backend, semelhante ao `jsRunner` mas no Node.js).
  4. **Busca Dinâmica**: Hoje o código inicial e os testes estão hardcoded nos componentes React (ex: `js-variaveis-desafio.js`). A integração ideal faria o frontend baixar esses dados (`GET /tarefas/:tarefaId`), obtendo o `scaffoldCode` e os `testCases` do backend, alimentando o `jsRunner` de forma dinâmica.

### 3.11 Páginas inexistentes
- **`/inventario`**: hoje 404. Não há conceito de inventário no backend. Opções: criar página estática ligada a conquistas locais, ou descartar do menu. **Decidir.**
- **`/ranking`**: hoje 404. **Gap de backend:** não existe endpoint de ranking. Seria preciso: (a) usar `GET /users` (professor) filtrando por turma e ordenando por `xpTotal` — mas aluno não tem permissão; (b) criar endpoint novo `GET /ranking?turmaId=` no backend (retornar nome+xp+nivel ordenados). **Decidir.**
- **`/configuracoes`**: hoje 404. Uso **professor**: listar/editar `escalaDeNota` da turma (`GET/PATCH /configuracoes/:turmaId`), CRUD de turmas (`POST/GET/PATCH/DELETE /turmas`), CRUD de tarefas (`POST/GET/PATCH/DELETE /tarefas`) e CRUD de usuários (`POST/GET/PATCH/DELETE /users`). Uso **aluno**: ver escala de notas da própria turma e dados do perfil. Exibir somente ações permitidas por `role`.
  - Prioridade: alta para professor (é onde ele cria tarefas); o fluxo "criar tarefa" hoje só existe via curl/script.

---

## 4. Fluxo de execução de código (modelo de tela de desafio)

Estado mínimo que a tela do desafio deve ter:

| Estado | Origem | Ação |
|---|---|---|
| Carregando tarefa | `GET /tarefas/:id` | skeleton |
| Tarefa não encontrada / sem permissão | 403/404 | mensagem + voltar ao mapa |
| Tarefa bloqueada (prazo vencido) | progresso `bloqueada` ou `POST /execucao` → 400 | aviso "prazo expirou" |
| Editando | Monaco | salvar em `useState` |
| Executando | `POST /execucao` | spinner no botão |
| Resultado | resposta do `/execucao` | painel de saída: erros, testes, nota, conceito, XP |
| Aprovado | `aprovada === true` | mensagem de sucesso + botão próximo |

---

## 5. Decisões pendentes (gaps do backend)

O plano acima esbarra em lacunas da API que precisam de decisão antes de implementar:

1. **Vínculo fase/trilha ↔ tarefa.** O backend só organiza por `tarefas` + `turmaIds`. Para o mapa de missões e a ordem das lições, o frontend pode ter uma tabela local `{fase, tarefaId, rota}` **ou** o backend ganha um campo `fase`/`ordem` nas tarefas (o DTO de criação não tem). *Recomendado:* tabela local agora; campo de ordem no backend depois (evita migração).
2. **Conteúdo/lições e quiz.** Não existe módulo de conteúdo nem quiz validado no backend. O `tipo: 'quiz'` já existe no enum mas nada executa quiz. *Recomendado:* manter conteúdo no frontend e registrar conclusão via `progresso`; modelar quiz real só se o professor precisar cadastrar perguntas.
3. **Ranking.** Sem endpoint. *Recomendado:* criar `GET /ranking?turmaId=` no backend (ordena alunos da turma por `xpTotal`) — pequeno, alto valor.
4. **Inventário.** Não existe no domínio. *Recomendado:* remover do menu ou página estática simples.
5. **Mana.** Não existe no backend. *Recomendado:* substituir por streak/XP na UI.
6. **Cadastro com role professor.** Risco de segurança (seção 3.3). *Recomendado:* cadastro cria apenas `aluno`; professor via script.
7. **Claims de role em token novo.** Após `register`, o claim `role` é gravado, mas o token atual do cliente pode não carregá-lo (cache de claims). *Ação:* após cadastro, `logout()` + `login()` para garantir token com claim (necessário para `@Roles` no backend).
8. **Validação de Tarefas JavaScript (Execução no Cliente).** Diferente de C, a validação ocorre no navegador. *Decisão:* aceitar a conclusão enviada pelo cliente (menos seguro, mais fácil) ou criar um mini-sandbox de validação JS no backend (mais seguro, mais complexo). *Recomendado:* aceitar chamadas do cliente para o MVP.

---

## 6. Ordem de execução recomendada

**Fase 1 — Fundações (desbloqueia tudo):**
1. Context de perfil + `refreshPerfil()` (2.2).
2. Proteção de rotas em todas as páginas + `loading.js`/`error.js` (2.1).
3. Cadastro real (3.3) e recuperar senha (3.4).

**Fase 2 — Produto principal:**
4. Tela de desafio integrada ao `/execucao` (3.9) — reutilizável para qualquer tarefa.
5. Dashboard ligando tarefa → rota do desafio + conceito/XP (3.5).
6. Mapa de missões com dados reais (3.6).

**Fase 3 — Painel do professor:**
7. Página Configurações (turmas, tarefas, usuários, escala) (3.10).
8. Ranking (decisão 5.3) e Aprendizado (3.7).

**Fase 4 — Acabamento:**
9. Landing (3.1), inventário (decisão 5.4), limpeza (2.5).

---

## 7. Critérios de "integração completa" — STATUS: ✅ 100% CONCLUÍDO

- [x] Todo usuário consegue se cadastrar (`/cadastro`), logar (`/login`), recuperar senha (`/login/recuperar-senha`) e acessar só o que é dele.
- [x] Toda rota autenticada redireciona para login quando necessário (`RequireAuth` + `PerfilContext`).
- [x] Desafios rodam no backend (`/trilhas/tarefa/[tarefaId]` via `POST /execucao` e trilhas de curso via `POST/PATCH /progresso`) com nota, conceito ETEC e XP reais refletidos no perfil.
- [x] Mapa de missões (`/missoes`), dashboard (`/dashboard`), aprendizado (`/aprendizado`), inventário (`/inventario`) e ranking (`/ranking`) derivam do progresso e dados reais da API.
- [x] Professor gerencia turmas, tarefas, alunos e escala de notas ETEC pela interface (`/configuracoes`).
- [x] Nenhum valor hardcoded de dados de usuário/XP/perfil permanece nas páginas.

