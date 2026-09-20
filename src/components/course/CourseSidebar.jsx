"use client";

import { useState } from 'react';
import Link from 'next/link';

export default function CourseSidebar({
  curso,
  moduloAtivoId,
  abaAtiva,
  onNavegar,
  progresso,
  isCollapsed,
  onToggleCollapse,
  userVideosCountPorModulo,
}) {
  const [modulosAbertos, setModulosAbertos] = useState({
    [moduloAtivoId || curso.modulos[0]?.id]: true,
  });

  const toggleModulo = (moduloId) => {
    setModulosAbertos((prev) => ({
      ...prev,
      [moduloId]: !prev[moduloId],
    }));
  };

  // Cálculo de progresso geral
  const totalModulos = curso.modulos.length;
  const modulosConcluidos = curso.modulos.filter(
    (m) => progresso[m.id]?.desafioConcluido
  ).length;
  const percentualConcluido = Math.round((modulosConcluidos / totalModulos) * 100);

  return (
    <aside
      className={`relative flex flex-col border-r border-white/10 bg-[#12131e] transition-all duration-300 z-30 ${
        isCollapsed ? 'w-16' : 'w-80'
      }`}
    >
      {/* Cabeçalho da Sidebar */}
      <div className="border-b border-white/10 p-4">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/20 text-2xl border border-purple-500/30">
                {curso.icone}
              </span>
              <div>
                <h2 className="text-sm font-extrabold text-white truncate max-w-[170px]">
                  {curso.titulo}
                </h2>
                <span
                  className={`inline-block text-[10px] font-bold uppercase tracking-wider rounded px-1.5 py-0.2 ${
                    curso.badgeTipo === 'beta'
                      ? 'bg-amber-500/20 text-amber-300'
                      : 'bg-emerald-500/20 text-emerald-300'
                  }`}
                >
                  {curso.badge}
                </span>
              </div>
            </div>
          )}

          <button
            onClick={onToggleCollapse}
            title={isCollapsed ? 'Expandir Menu' : 'Recolher Menu'}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-slate-400 hover:bg-white/5 hover:text-white transition"
          >
            {isCollapsed ? '▶' : '◀'}
          </button>
        </div>

        {/* Barra de Progresso Geral */}
        {!isCollapsed && (
          <div className="mt-4 space-y-1.5">
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span>Progresso da Trilha</span>
              <strong className="text-white">{percentualConcluido}%</strong>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${percentualConcluido}%`,
                  background: `linear-gradient(90deg, #6366f1, ${curso.cor})`,
                }}
              />
            </div>
            <div className="text-[10px] text-slate-500 text-right">
              {modulosConcluidos} de {totalModulos} fases concluídas
            </div>
          </div>
        )}
      </div>

      {/* Navegação da Ementa */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {/* Item: Apresentação da Trilha */}
        <button
          onClick={() => onNavegar(null, 'introducao')}
          className={`flex w-full items-center gap-3 rounded-xl p-2.5 text-xs font-bold transition ${
            abaAtiva === 'introducao'
              ? 'bg-purple-600 text-white shadow-lg shadow-purple-950/50'
              : 'text-slate-300 hover:bg-white/5 hover:text-white'
          }`}
        >
          <span className="text-base">🧭</span>
          {!isCollapsed && <span>Apresentação & Ementa</span>}
        </button>

        {!isCollapsed && (
          <div className="px-2 pt-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Fases & Módulos
          </div>
        )}

        {/* Lista de Módulos */}
        {curso.modulos.map((modulo) => {
          const aberto = modulosAbertos[modulo.id];
          const ehModuloAtivo = moduloAtivoId === modulo.id && abaAtiva !== 'introducao';
          const estaConcluido = progresso[modulo.id]?.desafioConcluido;
          const userVideos = userVideosCountPorModulo?.[modulo.id] || 0;

          return (
            <div key={modulo.id} className="rounded-xl border border-white/5 bg-[#161725]/60 overflow-hidden">
              {/* Cabeçalho do Módulo */}
              <button
                onClick={() => toggleModulo(modulo.id)}
                className={`flex w-full items-center justify-between p-2.5 text-left text-xs font-semibold transition ${
                  ehModuloAtivo
                    ? 'bg-purple-500/15 text-purple-300'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="text-sm shrink-0">{modulo.icone}</span>
                  {!isCollapsed && (
                    <div className="truncate">
                      <div className="text-[10px] uppercase tracking-wider text-slate-400">
                        Fase {modulo.numero}
                      </div>
                      <div className="truncate text-xs font-bold">{modulo.titulo}</div>
                    </div>
                  )}
                </div>

                {!isCollapsed && (
                  <div className="flex items-center gap-1.5 shrink-0">
                    {estaConcluido && (
                      <span className="text-emerald-400 text-xs" title="Módulo Concluído">
                        ✅
                      </span>
                    )}
                    <span className="text-slate-500 text-[10px]">{aberto ? '▲' : '▼'}</span>
                  </div>
                )}
              </button>

              {/* Sub-itens do Módulo */}
              {!isCollapsed && aberto && (
                <div className="border-t border-white/5 bg-[#12131f]/80 p-1.5 space-y-1">
                  {/* Aula Teórica */}
                  <button
                    onClick={() => onNavegar(modulo.id, 'aula')}
                    className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-xs transition ${
                      ehModuloAtivo && abaAtiva === 'aula'
                        ? 'bg-purple-600/30 text-purple-200 font-bold'
                        : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span>📖</span>
                      <span>Aula & Quiz</span>
                    </div>
                  </button>

                  {/* Vídeos Tutoriais */}
                  <button
                    onClick={() => onNavegar(modulo.id, 'video')}
                    className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-xs transition ${
                      ehModuloAtivo && abaAtiva === 'video'
                        ? 'bg-purple-600/30 text-purple-200 font-bold'
                        : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span>📺</span>
                      <span>Vídeos Tutoriais</span>
                    </div>
                    {userVideos > 0 && (
                      <span className="rounded-full bg-amber-400/20 px-1.5 text-[9px] font-bold text-amber-300">
                        +{userVideos} meu(s)
                      </span>
                    )}
                  </button>

                  {/* Desafio Principal */}
                  <button
                    onClick={() => onNavegar(modulo.id, 'desafio')}
                    className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-xs transition ${
                      ehModuloAtivo && abaAtiva === 'desafio'
                        ? 'bg-purple-600/30 text-purple-200 font-bold'
                        : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span>⚔️</span>
                      <span>Desafio Monaco</span>
                    </div>
                    <span className="text-[10px] text-purple-400 font-bold">
                      +{modulo.desafio?.xp || 100} XP
                    </span>
                  </button>

                  {/* Exercícios Opcionais */}
                  <button
                    onClick={() => onNavegar(modulo.id, 'opcionais')}
                    className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-xs transition ${
                      ehModuloAtivo && abaAtiva === 'opcionais'
                        ? 'bg-purple-600/30 text-purple-200 font-bold'
                        : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span>🎯</span>
                      <span>Exercícios Extras</span>
                    </div>
                    <span className="rounded-full bg-purple-500/20 px-1.5 text-[9px] font-bold text-purple-300">
                      {modulo.exerciciosOpcionais?.length || 0}
                    </span>
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Links de Rodapé */}
      <div className="border-t border-white/10 p-3 space-y-1">
        <Link
          href="/trilhas"
          className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-slate-400 hover:bg-white/5 hover:text-white transition"
        >
          <span>←</span>
          {!isCollapsed && <span>Todas as Trilhas</span>}
        </Link>
        <Link
          href="/missoes"
          className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-slate-400 hover:bg-white/5 hover:text-white transition"
        >
          <span>🗺️</span>
          {!isCollapsed && <span>Mapa de Missões</span>}
        </Link>
      </div>
    </aside>
  );
}
