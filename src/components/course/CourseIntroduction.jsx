"use client";

export default function CourseIntroduction({ curso, onIniciarTrilha, onNavegarParaModulo }) {
  const intro = curso.introducao || {};

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Banner Principal da Trilha */}
      <div
        className="relative overflow-hidden rounded-3xl border p-8 md:p-10 shadow-2xl"
        style={{
          background: `radial-gradient(circle at 10% 20%, ${curso.corBg}, rgba(18, 19, 29, 0.95) 75%)`,
          borderColor: curso.corBorda,
        }}
      >
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-3xl shadow-inner border border-white/10">
                {curso.icone}
              </span>
              <span
                className={`rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wider ${
                  curso.badgeTipo === 'beta'
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 animate-pulse'
                }`}
              >
                {curso.badge}
              </span>
              <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-semibold text-slate-300 border border-white/10">
                ⭐ {curso.xpTotalEstimado} XP Total
              </span>
              <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-semibold text-slate-300 border border-white/10">
                ⏱️ {curso.duracaoEstimada}
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
              {intro.chamada || `Trilha de ${curso.titulo}`}
            </h1>

            <p className="text-sm md:text-base text-slate-300 leading-relaxed">
              {intro.apresentacao || curso.descricaoCurta}
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                onClick={onIniciarTrilha}
                className="flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-extrabold text-white shadow-xl hover:brightness-110 active:scale-95 transition"
                style={{
                  background: `linear-gradient(135deg, ${curso.cor}, #7c3aed)`,
                }}
              >
                ⚔️ Iniciar Trilha / Começar pelo Módulo 1
              </button>
              <button
                onClick={() => onNavegarParaModulo(curso.modulos[0]?.id, 'video')}
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-200 hover:bg-white/10 hover:text-white transition"
              >
                📺 Ver Vídeos Tutoriais
              </button>
            </div>
          </div>

          {/* Card Resumo Lateral */}
          <div className="w-full md:w-72 shrink-0 rounded-2xl border border-white/10 bg-[#161725]/80 p-5 backdrop-blur-md space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Ficha da Trilha
            </h4>
            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-slate-400">Linguagem:</span>
                <strong className="text-white">{curso.titulo}</strong>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-slate-400">Módulos:</span>
                <strong className="text-white">{curso.modulos.length} Fases</strong>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-slate-400">Exercícios Opcionais:</span>
                <strong className="text-purple-300">
                  {curso.modulos.reduce((acc, m) => acc + (m.exerciciosOpcionais?.length || 0), 0)}+ Desafios Extras
                </strong>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-slate-400">Execução:</span>
                <strong className={curso.badgeTipo === 'real' ? 'text-emerald-400' : 'text-amber-400'}>
                  {curso.badgeTipo === 'real' ? 'Real no Browser' : 'Beta (Análise)'}
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Nível:</span>
                <strong className="text-white">{curso.nivelRecomendado}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Alerta de Versão Beta se for Linguagem C */}
      {curso.avisoBeta && (
        <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-5 text-slate-200">
          <div className="flex items-start gap-3">
            <span className="text-2xl">🧪</span>
            <div>
              <h3 className="text-sm font-bold text-amber-300">
                Aviso: Trilha C marcada como &quot;Beta | Sem execução real&quot;
              </h3>
              <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                {curso.avisoBeta}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Como vai ser a Trilha (Metodologia) */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="text-xl">🧭</span>
          <h2 className="text-xl font-bold text-white">Como vai ser a sua Trilha?</h2>
        </div>
        <p className="text-xs text-slate-400">
          Cada fase da sua jornada de aprendizado foi estruturada em 5 pilares para você dominar a programação de verdade:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {(intro.metodologia || []).map((passo, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#161725] p-5 hover:border-purple-500/40 hover:bg-[#1a1c2d] transition"
            >
              <div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-2xl mb-3 border border-white/10">
                  {passo.icone}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400">
                  Passo {idx + 1}
                </span>
                <h3 className="text-sm font-bold text-white mt-1 mb-2">{passo.titulo}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{passo.descricao}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Grade Curricular Completa (Syllabus dos Módulos) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">🗺️</span>
            <h2 className="text-xl font-bold text-white">Grade Curricular da Trilha</h2>
          </div>
          <span className="text-xs text-slate-400">{curso.modulos.length} Módulos Integrados</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {curso.modulos.map((modulo) => (
            <div
              key={modulo.id}
              className="group rounded-2xl border border-white/10 bg-[#151623] p-5 hover:border-purple-500/40 hover:bg-[#191b2c] transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 text-xl border border-purple-500/20">
                      {modulo.icone}
                    </span>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-purple-400">
                        Módulo {modulo.numero}
                      </span>
                      <h3 className="text-base font-bold text-white group-hover:text-purple-300 transition">
                        {modulo.titulo}
                      </h3>
                    </div>
                  </div>
                  <span className="rounded-full bg-purple-500/10 px-2.5 py-1 text-[11px] font-semibold text-purple-300">
                    +{modulo.xpModulo} XP
                  </span>
                </div>

                <p className="text-xs text-slate-400 mb-3">{modulo.subtitulo}</p>

                {/* Sub-itens inclusos no módulo */}
                <div className="flex flex-wrap gap-2 text-[11px] text-slate-300 mb-4">
                  <span className="rounded-lg bg-white/5 px-2.5 py-1 border border-white/5">
                    📖 Aula & Quiz
                  </span>
                  <span className="rounded-lg bg-white/5 px-2.5 py-1 border border-white/5">
                    📺 {modulo.videos?.length || 1} Vídeo(s)
                  </span>
                  <span className="rounded-lg bg-white/5 px-2.5 py-1 border border-white/5">
                    ⚔️ Desafio Monaco
                  </span>
                  <span className="rounded-lg bg-purple-500/15 text-purple-300 px-2.5 py-1 border border-purple-500/20">
                    🎯 {modulo.exerciciosOpcionais?.length || 0} Opcionais
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/5 pt-3">
                <button
                  onClick={() => onNavegarParaModulo(modulo.id, 'aula')}
                  className="text-xs font-bold text-purple-400 hover:text-purple-300 hover:underline transition"
                >
                  📖 Ver Conteúdo da Aula →
                </button>
                <button
                  onClick={() => onNavegarParaModulo(modulo.id, 'desafio')}
                  className="rounded-lg bg-purple-600/30 px-3 py-1.5 text-xs font-semibold text-purple-200 hover:bg-purple-600 hover:text-white transition"
                >
                  ⚔️ Ir para Desafio
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* O que você vai dominar */}
      {intro.competencias && (
        <div className="rounded-2xl border border-white/10 bg-[#161725] p-6 space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-xl">🏆</span>
            <h3 className="text-lg font-bold text-white">Competências que você vai dominar</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {intro.competencias.map((comp, idx) => (
              <div key={idx} className="flex items-center gap-2.5 text-xs text-slate-300">
                <span className="text-emerald-400 font-bold">✓</span>
                <span>{comp}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
