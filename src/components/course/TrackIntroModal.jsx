"use client";

import { useRouter } from 'next/navigation';

export default function TrackIntroModal({ isOpen, onClose, curso }) {
  const router = useRouter();

  if (!isOpen || !curso) return null;

  const intro = curso.introducao || {};

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-[#141523] p-6 md:p-8 shadow-2xl text-slate-100">
        {/* Botão Fechar */}
        <button
          onClick={onClose}
          className="absolute right-5 top-5 rounded-full bg-white/10 p-2 text-slate-400 hover:bg-white/20 hover:text-white transition"
        >
          ✕
        </button>

        {/* Cabeçalho do Modal */}
        <div className="flex items-start gap-4 mb-6 pr-8">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-purple-500/20 text-3xl border border-purple-500/30">
            {curso.icone}
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase ${
                  curso.badgeTipo === 'beta'
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                }`}
              >
                {curso.badge}
              </span>
              <span className="text-xs text-slate-400">⏱️ {curso.duracaoEstimada}</span>
              <span className="text-xs text-purple-400 font-semibold">⭐ {curso.xpTotalEstimado} XP</span>
            </div>
            <h2 className="text-2xl font-black text-white">{curso.titulo}</h2>
            <p className="text-xs text-slate-300 mt-1">{intro.chamada || curso.descricaoCurta}</p>
          </div>
        </div>

        {curso.avisoBeta && (
          <div className="mb-6 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs text-amber-200">
            🧪 <strong>Versão Beta:</strong> {curso.avisoBeta}
          </div>
        )}

        {/* Como Funciona a Trilha */}
        <div className="space-y-3 mb-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-purple-400">
            🧭 Como Funciona a Dinâmica da Trilha:
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {(intro.metodologia || []).map((m, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-white/5 bg-[#191a2b] p-3.5 space-y-1"
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg">{m.icone}</span>
                  <h4 className="text-xs font-bold text-white">{m.titulo}</h4>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">{m.descricao}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Módulos Inclusos */}
        <div className="space-y-3 mb-8">
          <h3 className="text-sm font-bold uppercase tracking-wider text-purple-400">
            📚 Módulos & Desafios da Trilha ({curso.modulos.length}):
          </h3>
          <div className="space-y-2">
            {curso.modulos.map((mod) => (
              <div
                key={mod.id}
                className="flex items-center justify-between rounded-xl border border-white/5 bg-[#161726] p-3 text-xs"
              >
                <div className="flex items-center gap-3">
                  <span className="text-base">{mod.icone}</span>
                  <div>
                    <strong className="text-white block">
                      Módulo {mod.numero}: {mod.titulo}
                    </strong>
                    <span className="text-[11px] text-slate-400">{mod.subtitulo}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded bg-purple-500/20 px-2 py-0.5 text-[10px] text-purple-300 font-semibold">
                    +{mod.xpModulo} XP
                  </span>
                  <span className="rounded bg-white/5 px-2 py-0.5 text-[10px] text-slate-400">
                    +{mod.exerciciosOpcionais?.length || 0} opcionais
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Ações */}
        <div className="flex items-center justify-end gap-3 border-t border-white/10 pt-4">
          <button
            onClick={onClose}
            className="rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-400 hover:text-white transition"
          >
            Fechar
          </button>
          <button
            onClick={() => {
              onClose();
              router.push(`/trilhas/${curso.id}`);
            }}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-2.5 text-xs font-extrabold text-white shadow-lg shadow-purple-950/40 hover:brightness-110 active:scale-95 transition"
          >
            ⚔️ Acessar Trilha de {curso.titulo}
          </button>
        </div>
      </div>
    </div>
  );
}
