"use client";

import { useState } from 'react';
import Editor from '@monaco-editor/react';
import { runJS } from '@/lib/jsRunner';
import { usePerfil } from '../../context/PerfilContext';
import { getConceito, salvarProgressoAtividade } from '../../lib/api';

export default function ChallengeEditor({
  curso,
  modulo,
  onConcluirDesafio,
  onAvancar,
  onVerExerciciosOpcionais,
}) {
  const { desafio } = modulo;
  const isJavaScript = curso.id === 'javascript';
  const { perfil, refreshPerfil } = usePerfil();

  const [code, setCode] = useState(desafio.codigoInicial || '');
  const [output, setOutput] = useState('');
  const [isCorrect, setIsCorrect] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [conceitoObtido, setConceitoObtido] = useState(null);
  const [xpRegistrado, setXpRegistrado] = useState(null);

  const registrarSucessoNoBackend = async (sucesso) => {
    const xpAlvo = desafio.xp || modulo.xpModulo || 150;
    const nota = sucesso ? 100 : 30;
    if (!perfil?.uid) return;

    try {
      const prog = await salvarProgressoAtividade({
        alunoId: perfil.uid,
        tarefaId: `trilha_${curso.id}_${modulo.id}`,
        status: sucesso ? 'concluida' : 'em-andamento',
        melhorNota: nota,
        xpGanho: sucesso ? xpAlvo : 0,
      });
      setXpRegistrado(prog?.xpGanho ?? (sucesso ? xpAlvo : 0));

      if (perfil.turmaId) {
        const conc = await getConceito(perfil.turmaId, nota).catch(() => null);
        if (conc) setConceitoObtido(conc);
      }

      if (sucesso && onConcluirDesafio) {
        onConcluirDesafio();
      }
      await refreshPerfil();
    } catch {
      if (sucesso) {
        setXpRegistrado(xpAlvo);
        if (onConcluirDesafio) onConcluirDesafio();
      }
    }
  };

  const handleRunCode = async () => {
    setIsLoading(true);
    setOutput('⏳ Executando código...');
    setIsCorrect(null);

    if (isJavaScript) {
      try {
        const result = await runJS(code);

        if (result.error) {
          setIsCorrect(false);
          setOutput(`❌ Erro de Execução:\n${result.error}`);
          await registrarSucessoNoBackend(false);
        } else {
          const rawOutput = result.output || '';
          const validacao = desafio.validar
            ? desafio.validar(rawOutput, code)
            : { sucesso: true, mensagem: rawOutput };

          setIsCorrect(validacao.sucesso);
          setOutput(
            validacao.sucesso
              ? `${validacao.mensagem}\n\n📤 Saída do console:\n${rawOutput || '(sem saída direta)'}`
              : `${validacao.mensagem}\n\n📤 Sua saída:\n${rawOutput || '(sem saída direta)'}`
          );
          await registrarSucessoNoBackend(validacao.sucesso);
        }
      } catch (err) {
        setIsCorrect(false);
        setOutput(`❌ Falha interna ao executar: ${err.message}`);
      }
    } else {
      await new Promise((r) => setTimeout(r, 400));
      const validacao = desafio.validar
        ? desafio.validar('', code)
        : { sucesso: true, mensagem: 'Compilado com sucesso!' };

      setIsCorrect(validacao.sucesso);
      setOutput(validacao.mensagem);
      await registrarSucessoNoBackend(validacao.sucesso);
    }

    setIsLoading(false);
  };

  const handleLimpar = () => {
    setCode(desafio.codigoInicial || '');
    setOutput('');
    setIsCorrect(null);
  };

  const handleAplicarSolucao = () => {
    setCode(desafio.solucao);
    setShowSolution(false);
    setOutput('');
    setIsCorrect(null);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Cabeçalho do Desafio */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-purple-500/20 bg-gradient-to-r from-purple-950/30 via-[#161726] to-[#12131f] p-5">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-400">
              ⚔️ Desafio Prático Obrigatório
            </span>
            <span className="rounded-full bg-purple-500/20 px-2.5 py-0.5 text-[11px] font-bold text-purple-300 border border-purple-500/30">
              +{desafio.xp || 100} XP
            </span>
            {conceitoObtido && (
              <span
                className="rounded-full px-2.5 py-0.5 text-[11px] font-extrabold border"
                style={{
                  backgroundColor: `${conceitoObtido.cor || '#10b981'}22`,
                  borderColor: conceitoObtido.cor || '#10b981',
                  color: conceitoObtido.cor || '#6ee7b7',
                }}
              >
                Conceito ETEC: {conceitoObtido.conceito}
              </span>
            )}
            {!isJavaScript && (
              <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold text-amber-300 border border-amber-500/30">
                🧪 VALIDAÇÃO ESTÁTICA + SINCRONIZAÇÃO DE PROGRESSO
              </span>
            )}
          </div>
          <h2 className="text-xl font-extrabold text-white mt-1">{desafio.titulo}</h2>
          <p className="text-xs text-slate-300 max-w-2xl mt-1 leading-relaxed">
            {desafio.descricao}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowHint(!showHint)}
            className="flex items-center gap-1.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2 text-xs font-semibold text-amber-300 hover:bg-amber-500/20 transition"
          >
            💡 {showHint ? 'Ocultar Dica' : 'Dica'}
          </button>
          <button
            onClick={() => setShowSolution(!showSolution)}
            className="flex items-center gap-1.5 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-2 text-xs font-semibold text-indigo-300 hover:bg-indigo-500/20 transition"
          >
            ✨ {showSolution ? 'Ocultar Solução' : 'Solução'}
          </button>
          <button
            onClick={handleLimpar}
            className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-400 hover:bg-white/10 hover:text-white transition"
          >
            🗑️ Limpar
          </button>
        </div>
      </div>

      {/* Caixa de Dica */}
      {showHint && desafio.dica && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs text-amber-200 animate-in fade-in duration-200">
          <strong>💡 Dica do Mentor:</strong> {desafio.dica}
        </div>
      )}

      {/* Caixa de Solução */}
      {showSolution && desafio.solucao && (
        <div className="rounded-xl border border-indigo-500/30 bg-indigo-950/30 p-4 text-xs text-indigo-200 space-y-3 animate-in fade-in duration-200">
          <div className="flex items-center justify-between">
            <strong>✨ Solução Sugerida:</strong>
            <button
              onClick={handleAplicarSolucao}
              className="rounded-lg bg-indigo-600 px-3 py-1 text-xs font-bold text-white hover:bg-indigo-500 transition"
            >
              Copiar para o Editor
            </button>
          </div>
          <pre className="overflow-x-auto rounded-lg bg-black/50 p-3 font-mono text-[12px] text-slate-200">
            {desafio.solucao}
          </pre>
        </div>
      )}

      {/* Split: Editor Monaco e Console Terminal */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Editor de Código */}
        <div className="lg:col-span-7 flex flex-col rounded-2xl border border-white/10 bg-[#12131e] overflow-hidden shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#161725] px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="flex h-3 w-3 rounded-full bg-red-500/70" />
              <span className="flex h-3 w-3 rounded-full bg-amber-500/70" />
              <span className="flex h-3 w-3 rounded-full bg-emerald-500/70" />
              <span className="ml-2 font-mono text-xs text-slate-400">
                {isJavaScript ? 'desafio.js' : 'desafio.c'}
              </span>
            </div>
            <span className="text-[11px] text-slate-500 font-mono">Monaco Code Editor</span>
          </div>

          <div className="h-[420px] w-full">
            <Editor
              height="100%"
              defaultLanguage={isJavaScript ? 'javascript' : 'c'}
              language={isJavaScript ? 'javascript' : 'c'}
              value={code}
              theme="vs-dark"
              onChange={(val) => setCode(val || '')}
              loading={
                <div className="flex h-full items-center justify-center bg-[#12131e] text-xs text-slate-400">
                  🔄 Carregando editor...
                </div>
              }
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
            <span className="text-[11px] text-slate-400">
              Pressione o botão para executar seu código e registrar progresso
            </span>
            <button
              onClick={handleRunCode}
              disabled={isLoading}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-2 text-xs font-bold text-white shadow-lg shadow-emerald-950/40 hover:brightness-110 active:scale-95 disabled:opacity-50 transition"
            >
              {isLoading ? '⏳ Executando...' : '▶️ Executar Código'}
            </button>
          </div>
        </div>

        {/* Console / Terminal de Saída */}
        <div className="lg:col-span-5 flex flex-col rounded-2xl border border-white/10 bg-[#0d0e17] overflow-hidden shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#141523] px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-semibold text-slate-300">
                💻 Terminal / Saída
              </span>
            </div>
            <div>
              {isCorrect === true && (
                <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[11px] font-bold text-emerald-300">
                  ✅ Correto! (Nota 100)
                </span>
              )}
              {isCorrect === false && (
                <span className="rounded bg-red-500/20 px-2 py-0.5 text-[11px] font-bold text-red-300">
                  ❌ Incorreto
                </span>
              )}
              {isCorrect === null && (
                <span className="text-[11px] text-slate-500">Aguardando execução</span>
              )}
            </div>
          </div>

          <div className="flex-1 p-4 font-mono text-xs text-slate-200 overflow-y-auto max-h-[420px] min-h-[260px] whitespace-pre-wrap leading-relaxed">
            {output || (
              <span className="text-slate-500 italic">
                Clique em &quot;Executar Código&quot; para rodar seu programa e ver a resposta aqui.
              </span>
            )}
          </div>

          {/* Banner de Celebração de Sucesso */}
          {isCorrect === true && (
            <div className="border-t border-emerald-500/30 bg-emerald-950/30 p-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h4 className="text-xs font-bold text-emerald-300">
                    🎉 Desafio Concluído e Salvo no Servidor!
                  </h4>
                  <p className="text-[11px] text-slate-300 mt-0.5">
                    +{xpRegistrado ?? desafio.xp ?? 100} XP sincronizados no seu perfil!
                    {conceitoObtido ? ` · Conceito ${conceitoObtido.conceito}` : ''}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={onVerExerciciosOpcionais}
                    className="rounded-lg border border-purple-500/30 bg-purple-500/20 px-3 py-1.5 text-xs font-bold text-purple-200 hover:bg-purple-500/30 transition"
                  >
                    🎯 Treinar Opcionais
                  </button>
                  <button
                    onClick={onAvancar}
                    className="rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-500 transition"
                  >
                    Avançar →
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
