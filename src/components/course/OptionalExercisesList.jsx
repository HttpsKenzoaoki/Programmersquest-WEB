"use client";

import { useMemo, useState } from 'react';
import Editor from '@monaco-editor/react';
import { runJS } from '@/lib/jsRunner';
import { usePerfil } from '../../context/PerfilContext';
import { salvarProgressoAtividade } from '../../lib/api';

export default function OptionalExercisesList({ curso, modulo, progressoBackend = [] }) {
  const exercicios = modulo.exerciciosOpcionais || [];
  const isJavaScript = curso.id === 'javascript';
  const { perfil, refreshPerfil } = usePerfil();

  const [exercicioAtivoIdx, setExercicioAtivoIdx] = useState(0);
  const exercicioAtual = exercicios[exercicioAtivoIdx] || exercicios[0];

  const [codigo, setCodigo] = useState(() => exercicioAtual?.codigoInicial || '');
  const [output, setOutput] = useState('');
  const [isCorrect, setIsCorrect] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  const storageKey = `pq_opcionais_concluidos_${curso.id}`;
  const [concluidosLocal, setConcluidosLocal] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        return JSON.parse(localStorage.getItem(storageKey) || '{}');
      } catch {
        return {};
      }
    }
    return {};
  });

  const concluidos = useMemo(() => {
    const combinado = { ...concluidosLocal };
    if (Array.isArray(progressoBackend)) {
      const prefixo = `opcional_${curso.id}_`;
      progressoBackend.forEach((p) => {
        if (p.tarefaId?.startsWith(prefixo) && p.status === 'concluida') {
          const exId = p.tarefaId.slice(prefixo.length);
          combinado[exId] = true;
        }
      });
    }
    return combinado;
  }, [concluidosLocal, progressoBackend, curso.id]);

  if (exercicios.length === 0) {
    return (
      <div className="rounded-2xl border border-white/10 bg-[#151623] p-10 text-center text-slate-400">
        <span className="text-4xl mb-2 block">🎯</span>
        <h3 className="text-base font-bold text-white">Nenhum exercício opcional neste módulo</h3>
        <p className="text-xs text-slate-400 mt-1">
          Os exercícios obrigatórios já cobrem a totalidade dos pontos principais!
        </p>
      </div>
    );
  }

  const handleMudarExercicio = (novoIdx) => {
    setExercicioAtivoIdx(novoIdx);
    const ex = exercicios[novoIdx];
    if (ex) {
      setCodigo(ex.codigoInicial || '');
      setOutput('');
      setIsCorrect(null);
      setShowHint(false);
      setShowSolution(false);
    }
  };

  const marcarComoConcluido = async (ex) => {
    const novo = { ...concluidos, [ex.id]: true };
    setConcluidosLocal(novo);
    if (typeof window !== 'undefined') {
      localStorage.setItem(storageKey, JSON.stringify(novo));
    }
    if (perfil?.uid) {
      try {
        await salvarProgressoAtividade({
          alunoId: perfil.uid,
          tarefaId: `opcional_${curso.id}_${ex.id}`,
          status: 'concluida',
          melhorNota: 100,
          xpGanho: ex.xp || 50,
        });
        await refreshPerfil();
      } catch {
        // salvo localmente
      }
    }
  };

  const handleTestarExercicio = async () => {
    if (!exercicioAtual) return;

    setIsLoading(true);
    setOutput('⏳ Validando exercício...');
    setIsCorrect(null);

    if (isJavaScript) {
      try {
        const result = await runJS(codigo);
        if (result.error) {
          setIsCorrect(false);
          setOutput(`❌ Erro de Execução:\n${result.error}`);
        } else {
          const raw = result.output || '';
          const res = exercicioAtual.validar
            ? exercicioAtual.validar(raw, codigo)
            : { sucesso: true, mensagem: raw };

          setIsCorrect(res.sucesso);
          setOutput(
            res.sucesso
              ? `${res.mensagem}\n\n📤 Saída obtida:\n${raw || '(sem saída direta)'}`
              : `${res.mensagem}\n\n📤 Sua saída:\n${raw || '(sem saída direta)'}`
          );

          if (res.sucesso) {
            await marcarComoConcluido(exercicioAtual);
          }
        }
      } catch (err) {
        setIsCorrect(false);
        setOutput(`❌ Falha: ${err.message}`);
      }
    } else {
      await new Promise((r) => setTimeout(r, 400));
      const res = exercicioAtual.validar
        ? exercicioAtual.validar('', codigo)
        : { sucesso: true, mensagem: 'Código válido!' };

      setIsCorrect(res.sucesso);
      setOutput(res.mensagem);

      if (res.sucesso) {
        await marcarComoConcluido(exercicioAtual);
      }
    }

    setIsLoading(false);
  };

  const totalConcluidosNoModulo = exercicios.filter((ex) => concluidos[ex.id]).length;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Banner Superior da Seção Opcional */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-purple-500/20 bg-gradient-to-r from-purple-950/30 via-[#151625] to-[#121320] p-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-400">
              🎯 Arena de Prática Opcional
            </span>
            <span className="rounded-full bg-purple-500/20 px-2.5 py-0.5 text-[11px] font-bold text-purple-300 border border-purple-500/30">
              {totalConcluidosNoModulo}/{exercicios.length} Concluídos
            </span>
          </div>
          <h2 className="text-xl font-extrabold text-white mt-1">
            Exercícios Opcionais do Módulo {modulo.numero}
          </h2>
          <p className="text-xs text-slate-300 mt-1">
            Treine sua lógica sem pressa. Esses exercícios garantem XP extra no seu perfil e fixam a matéria!
          </p>
        </div>

        <div className="flex items-center gap-2">
          {exercicios.map((ex, idx) => {
            const ativo = idx === exercicioAtivoIdx;
            const concluido = concluidos[ex.id];
            return (
              <button
                key={ex.id}
                onClick={() => handleMudarExercicio(idx)}
                className={`flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition-all ${
                  ativo
                    ? 'border-purple-500 bg-purple-600 text-white shadow-lg shadow-purple-950/50'
                    : concluido
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20'
                    : 'border-white/10 bg-[#161726] text-slate-300 hover:bg-[#1f2133]'
                }`}
              >
                <span>{ex.icone || '🎯'}</span>
                <span>Ex. {idx + 1}</span>
                {concluido && <span>✓</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Cartão do Exercício Selecionado */}
      {exercicioAtual && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#161725] p-5">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                    exercicioAtual.dificuldade === 'Fácil'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : exercicioAtual.dificuldade === 'Médio'
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      : 'bg-red-500/20 text-red-300 border border-red-500/30'
                  }`}
                >
                  {exercicioAtual.dificuldade}
                </span>
                <span className="rounded-full bg-purple-500/20 px-2 py-0.5 text-[10px] font-bold text-purple-300 border border-purple-500/30">
                  +{exercicioAtual.xp || 50} XP Bônus
                </span>
                {concluidos[exercicioAtual.id] && (
                  <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-400 border border-emerald-500/40">
                    ✅ Já Concluído
                  </span>
                )}
              </div>
              <h3 className="text-lg font-bold text-white">{exercicioAtual.titulo}</h3>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed max-w-3xl whitespace-pre-line">
                {exercicioAtual.descricao}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowHint(!showHint)}
                className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-300 hover:bg-amber-500/20 transition"
              >
                💡 {showHint ? 'Fechar Dica' : 'Dica'}
              </button>
              <button
                onClick={() => setShowSolution(!showSolution)}
                className="rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-3 py-1.5 text-xs font-semibold text-indigo-300 hover:bg-indigo-500/20 transition"
              >
                ✨ {showSolution ? 'Fechar Solução' : 'Solução'}
              </button>
            </div>
          </div>

          {showHint && exercicioAtual.dica && (
            <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs text-amber-200 animate-in fade-in duration-200">
              <strong>💡 Dica do Mago:</strong> {exercicioAtual.dica}
            </div>
          )}

          {showSolution && exercicioAtual.solucao && (
            <div className="rounded-xl border border-indigo-500/30 bg-indigo-950/30 p-4 text-xs text-indigo-200 space-y-2 animate-in fade-in duration-200">
              <div className="flex items-center justify-between">
                <strong>✨ Solução de Exemplo:</strong>
                <button
                  onClick={() => {
                    setCodigo(exercicioAtual.solucao);
                    setShowSolution(false);
                  }}
                  className="rounded-lg bg-indigo-600 px-3 py-1 text-xs font-bold text-white hover:bg-indigo-500 transition"
                >
                  Usar no Editor
                </button>
              </div>
              <pre className="overflow-x-auto rounded-lg bg-black/50 p-3 font-mono text-[12px] text-slate-200">
                {exercicioAtual.solucao}
              </pre>
            </div>
          )}

          {/* Editor e Terminal */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 flex flex-col rounded-2xl border border-white/10 bg-[#12131e] overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 bg-[#161725] px-4 py-2.5">
                <span className="font-mono text-xs text-slate-400">
                  {isJavaScript ? 'exercicio_opcional.js' : 'exercicio_opcional.c'}
                </span>
                <span className="text-[11px] text-slate-500 font-mono">Editor Interativo</span>
              </div>

              <div className="h-[360px] w-full">
                <Editor
                  height="100%"
                  defaultLanguage={isJavaScript ? 'javascript' : 'c'}
                  language={isJavaScript ? 'javascript' : 'c'}
                  value={codigo}
                  theme="vs-dark"
                  onChange={(val) => setCodigo(val || '')}
                  options={{
                    fontSize: 14,
                    fontFamily: 'Consolas, monospace',
                    minimap: { enabled: false },
                    scrollBeyondLastLine: false,
                    lineNumbers: 'on',
                    automaticLayout: true,
                    padding: { top: 12 },
                  }}
                />
              </div>

              <div className="flex items-center justify-between border-t border-white/10 bg-[#161725] px-4 py-3">
                <button
                  onClick={() => setCodigo(exercicioAtual.codigoInicial || '')}
                  className="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-slate-400 hover:text-white transition"
                >
                  Restaurar Código
                </button>
                <button
                  onClick={handleTestarExercicio}
                  disabled={isLoading}
                  className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-2 text-xs font-bold text-white shadow-lg shadow-purple-950/40 hover:brightness-110 active:scale-95 disabled:opacity-50 transition"
                >
                  {isLoading ? '⏳ Verificando...' : '▶️ Testar Exercício'}
                </button>
              </div>
            </div>

            {/* Console de Saída */}
            <div className="lg:col-span-5 flex flex-col rounded-2xl border border-white/10 bg-[#0d0e17] overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 bg-[#141523] px-4 py-2.5">
                <span className="font-mono text-xs font-semibold text-slate-300">
                  Console & Verificação
                </span>
                <div>
                  {isCorrect === true && (
                    <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[11px] font-bold text-emerald-300">
                      ✅ Aprovado!
                    </span>
                  )}
                  {isCorrect === false && (
                    <span className="rounded bg-red-500/20 px-2 py-0.5 text-[11px] font-bold text-red-300">
                      ❌ Incorreto
                    </span>
                  )}
                </div>
              </div>

              <div className="flex-1 p-4 font-mono text-xs text-slate-200 overflow-y-auto max-h-[360px] min-h-[220px] whitespace-pre-wrap leading-relaxed">
                {output || (
                  <span className="text-slate-500 italic">
                    Escreva seu código e clique em &quot;Testar Exercício&quot; para verificar.
                  </span>
                )}
              </div>

              {isCorrect === true && (
                <div className="border-t border-emerald-500/30 bg-emerald-950/30 p-3.5">
                  <div className="flex items-center justify-between text-xs text-emerald-300">
                    <span>🎉 Exercício Concluído! (+{exercicioAtual.xp || 50} XP no perfil)</span>
                    {exercicioAtivoIdx < exercicios.length - 1 && (
                      <button
                        onClick={() => handleMudarExercicio(exercicioAtivoIdx + 1)}
                        className="rounded-lg bg-emerald-600 px-3 py-1 text-xs font-bold text-white hover:bg-emerald-500 transition"
                      >
                        Próximo Exercício →
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
