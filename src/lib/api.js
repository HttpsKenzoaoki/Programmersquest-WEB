import { auth } from './firebase';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

// Busca um idToken fresco do usuário logado no Firebase
async function pegarToken() {
  if (!auth.currentUser) return '';
  return auth.currentUser.getIdToken();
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
  }

  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const text = await res.text();
  const data = text ? JSON.parse(text) : {};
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

export async function me() {
  return request('/auth/me');
}

// ---- Users ----
export async function getUsuario(uid) {
  return request(`/users/${uid}`);
}

// ---- Turmas ----
export async function listarTurmas() {
  return request('/turmas');
}

// ---- Tarefas ----
export async function listarTarefas(turmaId) {
  const query = turmaId ? `?turmaId=${encodeURIComponent(turmaId)}` : '';
  return request(`/tarefas${query}`);
}

// ---- Progresso ----
export async function listarProgresso(alunoId) {
  return request(`/progresso?alunoId=${encodeURIComponent(alunoId)}`);
}

export async function getProgresso(alunoId, tarefaId) {
  return request(`/progresso/find/${alunoId}/${tarefaId}`);
}

// ---- Configuracoes ----
export async function getConceito(turmaId, nota) {
  return request(
    `/configuracoes/${encodeURIComponent(turmaId)}/conceito?nota=${nota}`,
  );
}

// ---- Execucao ----
export async function executarTarefa(tarefaId, codigo) {
  return request('/execucao', {
    method: 'POST',
    body: { tarefaId, codigo },
  });
}
