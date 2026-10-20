/**
 * index.js — Catálogo Geral de Trilhas / Cursos do Programmer's Quest
 */

import { cursoJavaScript } from './javascript';
import { cursoC } from './c';

export const cursosDisponiveis = [
  cursoJavaScript,
  cursoC
];

export const mapaCursos = {
  javascript: cursoJavaScript,
  c: cursoC,
};

export function obterCurso(id) {
  if (!id) return null;
  const normalizado = id.toLowerCase().trim();
  return mapaCursos[normalizado] || null;
}

export function obterModulo(cursoId, moduloId) {
  const curso = obterCurso(cursoId);
  if (!curso) return null;
  return curso.modulos.find((m) => m.id === moduloId) || curso.modulos[0] || null;
}
