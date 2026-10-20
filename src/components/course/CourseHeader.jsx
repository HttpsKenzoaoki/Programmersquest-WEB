"use client";

import Link from 'next/link';

export default function CourseHeader({
  curso,
  modulo,
  abaAtiva,
  onMudarAba,
  onAnterior,
  onProximo,
  temAnterior,
  temProximo,
  moduloConcluido,
  onToggleConcluido,
  onAbrirModalAddVideo,
  perfil,
}) {
  const abaLabel = {
    introducao: '🧭 Apresentação da Trilha',
    aula: '📖 Aula Teórica',
    video: '📺 Vídeos Tutoriais',
    desafio: '⚔️ Desafio Monaco',
    opcionais: '🎯 Exercícios Opcionais',
  }[abaAtiva] || 'Conteúdo';

  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-[#0f1019]/90 backdrop-blur-md px-6 py-3">
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Breadcrumb & Identificação */}
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Link href="/dashboard" className="hover:text-white transition">
            🏠 Dashboard
          </Link>
          <span>/</span>
          <Link href="/trilhas" className="hover:text-white transition">
            Trilhas
          </Link>
          <span>/</span>
          <span className="font-bold text-white">{curso.titulo}</span>
          {modulo && abaAtiva !== 'introducao' && (
            <>
              <span>/</span>
              <span className="truncate max-w-[180px] text-slate-300">
                Módulo {modulo.numero}: {modulo.titulo}
              </span>
            </>
          )}
          <span>/</span>
          <span className="font-semibold text-purple-400">{abaLabel}</span>
        </div>

        {/* Status do Herói + Controles de Navegação */}
        <div className="flex items-center gap-2">
          {perfil && (
            <div className="hidden sm:flex items-center gap-2 rounded-xl border border-purple-500/30 bg-purple-950/30 px-3 py-1 text-[11px] font-semibold text-purple-200 mr-1">
              <span>🧙‍♂️ Nível {perfil.nivel || 1}</span>
              <span className="text-purple-400">·</span>
              <span className="text-amber-300 font-bold">⭐ {perfil.xpTotal || 0} XP</span>
            </div>
          )}

          {modulo && abaAtiva !== 'introducao' && (
            <>
              <button
                onClick={onToggleConcluido}
                className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                  moduloConcluido
                    ? 'border-emerald-500/50 bg-emerald-500/20 text-emerald-300'
                    : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
              >
                {moduloConcluido ? '✅ Concluído' : 'Marcar como Concluído'}
              </button>

              <button
                onClick={onAbrirModalAddVideo}
                className="flex items-center gap-1.5 rounded-xl border border-purple-500/30 bg-purple-500/10 px-3 py-1.5 text-xs font-bold text-purple-300 hover:bg-purple-500/20 transition"
                title="Adicionar meu próprio vídeo tutorial"
              >
                ➕ Meu Vídeo
              </button>
            </>
          )}

          <div className="h-5 w-px bg-white/10 mx-1" />

          <button
            onClick={onAnterior}
            disabled={!temAnterior}
            className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition"
          >
            ← Anterior
          </button>
          <button
            onClick={onProximo}
            disabled={!temProximo}
            className="flex items-center gap-1 rounded-xl bg-purple-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-purple-500 disabled:opacity-30 disabled:cursor-not-allowed transition"
          >
            Próximo →
          </button>
        </div>
      </div>

      {/* Abas Rápidas no Módulo */}
      {modulo && abaAtiva !== 'introducao' && (
        <div className="mt-3 flex items-center gap-2 overflow-x-auto border-t border-white/5 pt-2">
          <button
            onClick={() => onMudarAba('aula')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition ${
              abaAtiva === 'aula'
                ? 'bg-purple-600 text-white shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            📖 Aula Teórica
          </button>

          <button
            onClick={() => onMudarAba('video')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition ${
              abaAtiva === 'video'
                ? 'bg-purple-600 text-white shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            📺 Vídeos Tutoriais
          </button>

          <button
            onClick={() => onMudarAba('desafio')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition ${
              abaAtiva === 'desafio'
                ? 'bg-purple-600 text-white shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            ⚔️ Desafio Monaco
          </button>

          <button
            onClick={() => onMudarAba('opcionais')}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition ${
              abaAtiva === 'opcionais'
                ? 'bg-purple-600 text-white shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <span>🎯 Exercícios Opcionais</span>
            <span className="rounded-full bg-purple-500/20 px-1.5 py-0.2 text-[10px] text-purple-300">
              +{modulo.exerciciosOpcionais?.length || 0}
            </span>
          </button>
        </div>
      )}
    </header>
  );
}
