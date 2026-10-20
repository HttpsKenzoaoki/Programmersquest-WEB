import { auth } from './firebase';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

// Busca um idToken fresco do usuário logado no Firebase
async function pegarToken(forceRefresh = false) {
  if (!auth.currentUser) return '';
  return auth.currentUser.getIdToken(forceRefresh);
}

// Formata erros da API e do Firebase Auth em mensagens amigáveis em português
export function formatarErroApi(err) {
  if (!err) return 'Ocorreu um erro inesperado.';

  // Erros do Firebase Auth
  const code = err.code || '';
  if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
    return 'E-mail ou senha incorretos. Verifique suas credenciais.';
  }
  if (code === 'auth/email-already-in-use') {
    return 'Este e-mail já está em uso por outro herói.';
  }
  if (code === 'auth/weak-password') {
    return 'A senha deve ter pelo menos 6 caracteres.';
  }
  if (code === 'auth/invalid-email') {
    return 'O formato do e-mail informado é inválido.';
  }
  if (code === 'auth/too-many-requests') {
    return 'Muitas tentativas seguidas. Aguarde alguns instantes e tente novamente.';
  }

  // Mensagem direta da API (string ou array do class-validator)
  const msgApi = err?.data?.message;
  if (Array.isArray(msgApi) && msgApi.length > 0) {
    return msgApi.join(' · ');
  }
  if (typeof msgApi === 'string' && msgApi.trim()) {
    return msgApi;
  }

  // Fallback por status HTTP
  switch (err?.status) {
    case 400:
      return 'Dados inválidos. Verifique os campos preenchidos.';
    case 401:
      return 'Sessão expirada ou não autenticada. Faça login novamente.';
    case 403:
      return 'Você não tem permissão para realizar esta ação.';
    case 404:
      return 'Recurso não encontrado no servidor.';
    case 409:
      return 'Este registro já existe no sistema.';
    default:
      break;
  }

  if (typeof err.message === 'string' && err.message.trim()) {
    return err.message;
  }

  return 'Não foi possível concluir a operação. Verifique sua conexão.';
}

export async function request(
  path,
  { method = 'GET', body, auth: exigirAuth = true } = {},
) {
  const headers = { 'Content-Type': 'application/json' };

  if (exigirAuth) {
    const token = await pegarToken();
    if (!token) {
      throw { status: 401, data: { message: 'Não autenticado' } };
    }
    headers['Authorization'] = `Bearer ${token}`;
  } else if (auth?.currentUser) {
    try {
      const token = await pegarToken();
      if (token) headers['Authorization'] = `Bearer ${token}`;
    } catch {
      // ignora se rota for pública
    }
  }

  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (res.status === 204) {
    return null;
  }

  const text = await res.text();
  let data = {};
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = { message: text };
    }
  }
  if (!res.ok) throw { status: res.status, data };
  return data;
}

// ---- Auth ----
export async function loginApi(idToken) {
  return request('/auth/login', {
    method: 'POST',
    body: { idToken },
    auth: false,
  });
}

export async function registerApi({ idToken, nome, rm, role = 'aluno', turmaId }) {
  const payload = { idToken, nome, rm, role };
  if (turmaId) payload.turmaId = turmaId;
  return request('/auth/register', {
    method: 'POST',
    body: payload,
    auth: false,
  });
}

export async function me() {
  return request('/auth/me');
}

// ---- Users ----
export async function criarUsuario(dados) {
  return request('/users', {
    method: 'POST',
    body: dados,
  });
}

export async function listarUsuarios() {
  return request('/users');
}

export async function getUsuario(uid) {
  return request(`/users/${encodeURIComponent(uid)}`);
}

export async function atualizarUsuario(uid, dados) {
  return request(`/users/${encodeURIComponent(uid)}`, {
    method: 'PATCH',
    body: dados,
  });
}

export async function removerUsuario(uid) {
  return request(`/users/${encodeURIComponent(uid)}`, {
    method: 'DELETE',
  });
}

// ---- Ranking ----
export async function getRanking(turmaId) {
  const query = turmaId ? `?turmaId=${encodeURIComponent(turmaId)}` : '';
  return request(`/ranking${query}`, { auth: false });
}

// ---- Turmas ----
export async function criarTurma(dados) {
  return request('/turmas', {
    method: 'POST',
    body: dados,
  });
}

export async function listarTurmas() {
  return request('/turmas', { auth: false });
}

export async function getTurma(turmaId) {
  return request(`/turmas/${encodeURIComponent(turmaId)}`, { auth: false });
}

export async function atualizarTurma(turmaId, dados) {
  return request(`/turmas/${encodeURIComponent(turmaId)}`, {
    method: 'PATCH',
    body: dados,
  });
}

export async function removerTurma(turmaId) {
  return request(`/turmas/${encodeURIComponent(turmaId)}`, {
    method: 'DELETE',
  });
}

// ---- Tarefas ----
export async function criarTarefa(dados) {
  return request('/tarefas', {
    method: 'POST',
    body: dados,
  });
}

export async function listarTarefas(turmaId) {
  const query = turmaId ? `?turmaId=${encodeURIComponent(turmaId)}` : '';
  return request(`/tarefas${query}`);
}

export async function getTarefa(tarefaId) {
  return request(`/tarefas/${encodeURIComponent(tarefaId)}`);
}

export async function atualizarTarefa(id, dados) {
  return request(`/tarefas/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    body: dados,
  });
}

export async function removerTarefa(id) {
  return request(`/tarefas/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}

// ---- Progresso ----
export async function criarProgresso(dados) {
  return request('/progresso', {
    method: 'POST',
    body: dados,
  });
}

export async function listarProgresso(alunoId, tarefaId) {
  const params = new URLSearchParams();
  if (alunoId) params.set('alunoId', alunoId);
  if (tarefaId) params.set('tarefaId', tarefaId);
  const qs = params.toString();
  return request(`/progresso${qs ? `?${qs}` : ''}`);
}

export async function getProgresso(alunoId, tarefaId) {
  return request(
    `/progresso/find/${encodeURIComponent(alunoId)}/${encodeURIComponent(tarefaId)}`,
  );
}

export async function getProgressoComposto(progressoId) {
  return request(`/progresso/${encodeURIComponent(progressoId)}`);
}

export async function atualizarProgresso(progressoId, dados) {
  return request(`/progresso/${encodeURIComponent(progressoId)}`, {
    method: 'PATCH',
    body: dados,
  });
}

export async function removerProgresso(progressoId) {
  return request(`/progresso/${encodeURIComponent(progressoId)}`, {
    method: 'DELETE',
  });
}

// Helper: registra/atualiza conclusão de atividade (trilha, quiz, exercício opcional ou tarefa)
export async function salvarProgressoAtividade({
  alunoId,
  tarefaId,
  status = 'concluida',
  melhorNota = 100,
  xpGanho = 100,
  tentativas,
  errosComuns = [],
}) {
  return criarProgresso({
    alunoId,
    tarefaId,
    status,
    melhorNota,
    xpGanho,
    tentativas,
    ultimaTentativa: new Date().toISOString(),
    errosComuns,
  });
}

// ---- Configurações ----
export async function getConfiguracoes(turmaId) {
  return request(`/configuracoes/${encodeURIComponent(turmaId)}`);
}

export async function getConceito(turmaId, nota) {
  return request(
    `/configuracoes/${encodeURIComponent(turmaId)}/conceito?nota=${encodeURIComponent(nota)}`,
  );
}

export async function atualizarEscala(turmaId, escalaDeNota) {
  const body = Array.isArray(escalaDeNota)
    ? { escalaDeNota }
    : escalaDeNota;
  return request(`/configuracoes/${encodeURIComponent(turmaId)}`, {
    method: 'PATCH',
    body,
  });
}

// ---- Execução ----
export async function executarTarefa(tarefaId, codigo) {
  return request('/execucao', {
    method: 'POST',
    body: { tarefaId, codigo },
  });
}
