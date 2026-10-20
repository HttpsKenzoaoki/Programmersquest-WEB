"use client";

import { useState } from 'react';
import { usePerfil } from '../../context/PerfilContext';
import { salvarProgressoAtividade } from '../../lib/api';

export default function LessonViewer({ curso, modulo, onIrParaVideo, onIrParaDesafio }) {
  const { aula } = modulo;
  const { perfil, refreshPerfil } = usePerfil();
  const [opcaoSelecionada, setOpcaoSelecionada] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [xpSincronizado, setXpSincronizado] = useState(false);

  if (!aula) {
    return (
      <div className="rounded-2xl border border-white/10 bg-[#151623] p-8 text-center text-slate-400">
        Nenhum conteúdo teórico disponível para este módulo.
      </div>
    );
  }

  const handleResponderQuiz = async (opcao, idx) => {
    setOpcaoSelecionada(idx);
    setFeedback({
      correta: opcao.correta,
      mensagem: opcao.feedback,
    });

    if (opcao.correta && perfil?.uid && !xpSincronizado) {
      try {
        await salvarProgressoAtividade({
          alunoId: perfil.uid,
          tarefaId: `quiz_${curso?.id || 'trilha'}_${modulo.id}`,
          status: 'concluida',
          melhorNota: 100,
          xpGanho: 50,
        });
        setXpSincronizado(true);
        await refreshPerfil();
      } catch {
        // ignora se offline
      }
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Cabeçalho da Aula */}
      <div className="rounded-2xl border border-purple-500/20 bg-gradient-to-r from-purple-950/30 via-[#151624] to-[#11121c] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-purple-400">
            📖 Aula Teórica • Módulo {modulo.numero}
          </span>
          <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-400 border border-white/10">
            ⏱️ {aula.tempoLeitura || '5 min'} de leitura
          </span>
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold text-white">{aula.titulo}</h1>
      </div>

      {/* Conteúdo da Aula */}
      <div className="rounded-2xl border border-white/10 bg-[#161725] p-6 md:p-8 space-y-6 text-slate-300 text-sm md:text-base leading-relaxed">
        {aula.conteudo.split('\n\n').map((bloco, idx) => {
          const texto = bloco.trim();
          if (!texto) return null;

          if (texto.startsWith('### ')) {
            return (
              <h3 key={idx} className="text-lg md:text-xl font-bold text-white pt-2 border-t border-white/5 first:border-0 first:pt-0">
                {texto.replace('### ', '')}
              </h3>
            );
          }

          if (texto.startsWith('---')) {
            return <hr key={idx} className="border-white/10 my-4" />;
          }

          if (texto.startsWith('```')) {
            const linhas = texto.split('\n');
            const codigo = linhas.slice(1, -1).join('\n');
            return (
              <div key={idx} className="overflow-hidden rounded-xl border border-white/10 bg-[#0c0d14] p-4 font-mono text-xs md:text-sm text-purple-200">
                <pre className="overflow-x-auto whitespace-pre">{codigo}</pre>
              </div>
            );
          }

          if (texto.startsWith('- ') || texto.startsWith('1. ')) {
            const itens = texto.split('\n');
            return (
              <ul key={idx} className="space-y-1.5 pl-5 list-disc text-slate-300 text-sm">
                {itens.map((item, itemIdx) => (
                  <li key={itemIdx}>
                    {item.replace(/^[-*]\s+|\d+\.\s+/, '')}
                  </li>
                ))}
              </ul>
            );
          }

          return (
            <p key={idx} className="text-slate-300 leading-relaxed text-sm">
              {texto}
            </p>
          );
        })}
      </div>

      {/* Quiz de Fixação */}
      {aula.quiz && (
        <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-indigo-950/20 via-[#151728] to-[#121320] p-6 md:p-8 space-y-5 shadow-xl">
          <div className="flex items-center justify-between gap-2.5 flex-wrap">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/20 text-xl border border-indigo-500/30">
                🎯
              </span>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-400">
                  Quiz de Fixação (+50 XP)
                </span>
                <h3 className="text-base md:text-lg font-bold text-white">
                  {aula.quiz.pergunta}
                </h3>
              </div>
            </div>
            {xpSincronizado && (
              <span className="rounded-full bg-emerald-500/20 border border-emerald-500/40 px-3 py-1 text-xs font-bold text-emerald-300">
                ✅ +50 XP Registrados no Perfil
              </span>
            )}
          </div>

          <div className="space-y-2.5">
            {aula.quiz.opcoes.map((op, idx) => {
              const selecionada = opcaoSelecionada === idx;
              return (
                <button
                  key={idx}
                  onClick={() => handleResponderQuiz(op, idx)}
                  className={`w-full text-left rounded-xl border p-4 text-xs md:text-sm font-medium transition-all ${
                    selecionada
                      ? op.correta
                        ? 'border-emerald-500 bg-emerald-500/20 text-emerald-200 shadow-md'
                        : 'border-red-500 bg-red-500/20 text-red-200'
                      : 'border-white/10 bg-[#161726] text-slate-300 hover:border-indigo-500/40 hover:bg-[#1c1e30]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>
                      <strong className="mr-2 text-indigo-400">
                        {String.fromCharCode(65 + idx)})
                      </strong>
                      {op.texto}
                    </span>
                    {selecionada && (
                      <span className="text-base">{op.correta ? '✅' : '❌'}</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {feedback && (
            <div
              className={`rounded-xl border p-4 text-xs md:text-sm leading-relaxed animate-in fade-in duration-200 ${
                feedback.correta
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                  : 'border-red-500/40 bg-red-500/10 text-red-300'
              }`}
            >
              <strong>{feedback.correta ? '🎉 Parabéns!' : '⚠️ Ops, não foi dessa vez:'}</strong>{' '}
              {feedback.mensagem}
            </div>
          )}
        </div>
      )}

      {/* Botões de Ação do Rodapé */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
        <button
          onClick={onIrParaVideo}
          className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-xs md:text-sm font-semibold text-slate-300 hover:bg-white/10 hover:text-white transition"
        >
          📺 Assistir Vídeo Tutorial do Módulo
        </button>

        <button
          onClick={onIrParaDesafio}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-3 text-xs md:text-sm font-bold text-white shadow-lg shadow-purple-950/40 hover:brightness-110 active:scale-95 transition"
        >
          ⚔️ Ir para o Desafio Prático →
        </button>
      </div>
    </div>
  );
}
