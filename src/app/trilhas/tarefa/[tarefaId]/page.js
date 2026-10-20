"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Editor from "@monaco-editor/react";
import RequireAuth from "../../../../components/RequireAuth";
import {
  executarTarefa,
  formatarErroApi,
  getConceito,
  getProgresso,
  getTarefa,
} from "../../../../lib/api";

const MAPA_LINGUAGEM_MONACO = {
  c: "c",
  javascript: "javascript",
  python: "python",
  portugol: "plaintext",
};

const CODIGO_INICIAL_PADRAO = {
  c: `#include <stdio.h>\n\nint main() {\n    // SEU CODIGO AQUI\n    return 0;\n}`,
  javascript: `// SEU CODIGO AQUI\n`,
  python: `# SEU CODIGO AQUI\n`,
  portugol: `programa {\n  funcao inicio() {\n    // SEU CODIGO AQUI\n  }\n}`,
};

function TelaDesafioTarefa({ perfil, refreshPerfil }) {
  const params = useParams();
  const router = useRouter();
  const tarefaId = params?.tarefaId ? String(params.tarefaId) : "";

  const [tarefa, setTarefa] = useState(null);
  const [progresso, setProgresso] = useState(null);
  const [conceitoAtual, setConceitoAtual] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erroCarregamento, setErroCarregamento] = useState("");

  const [codigo, setCodigo] = useState("");
  const [executando, setExecutando] = useState(false);
  const [resultado, setResultado] = useState(null);
  const [erroExecucaoApi, setErroExecucaoApi] = useState("");
  const [agora] = useState(() => Date.now());

  useEffect(() => {
    async function carregar() {
      if (!tarefaId) return;
      setCarregando(true);
      setErroCarregamento("");
      try {
        const t = await getTarefa(tarefaId);
        setTarefa(t);

        const inicial =
          t.scaffoldCode && t.scaffoldCode.trim()
            ? t.scaffoldCode
            : CODIGO_INICIAL_PADRAO[t.linguagem] || "// SEU CODIGO AQUI\n";
        setCodigo(inicial);

        try {
          const prog = await getProgresso(perfil.uid, tarefaId);
          setProgresso(prog);
          const turmaAlvo = perfil.turmaId || t.turmaIds?.[0];
          if (turmaAlvo && prog?.melhorNota !== undefined && prog.tentativas > 0) {
            const conc = await getConceito(turmaAlvo, prog.melhorNota).catch(
              () => null,
            );
            setConceitoAtual(conc);
          }
        } catch {
          setProgresso(null);
        }
      } catch (err) {
        setErroCarregamento(formatarErroApi(err));
      } finally {
        setCarregando(false);
      }
    }
    carregar();
  }, [tarefaId, perfil.uid, perfil.turmaId]);

  const prazoVencido =
    perfil.role !== "professor" &&
    tarefa?.prazo &&
    new Date(tarefa.prazo).getTime() < agora;
  const bloqueada =
    perfil.role !== "professor" &&
    (progresso?.status === "bloqueada" || prazoVencido);

  const handleExecutar = async () => {
    if (!tarefa || bloqueada) return;
    setExecutando(true);
    setErroExecucaoApi("");
    setResultado(null);

    try {
      const res = await executarTarefa(tarefa.tarefaId, codigo);
      setResultado(res);
      if (res.progresso) {
        setProgresso((prev) => ({
          ...(prev || {}),
          ...res.progresso,
        }));
      }

      const turmaAlvo = perfil.turmaId || tarefa.turmaIds?.[0];
      if (turmaAlvo && typeof res.nota === "number") {
        const conc = await getConceito(turmaAlvo, res.nota).catch(() => null);
        if (conc) setConceitoAtual(conc);
      }

      await refreshPerfil();
    } catch (err) {
      setErroExecucaoApi(formatarErroApi(err));
    } finally {
      setExecutando(false);
    }
  };

  const handleRestaurar = () => {
    if (!tarefa) return;
    const inicial =
      tarefa.scaffoldCode && tarefa.scaffoldCode.trim()
        ? tarefa.scaffoldCode
        : CODIGO_INICIAL_PADRAO[tarefa.linguagem] || "// SEU CODIGO AQUI\n";
    setCodigo(inicial);
    setResultado(null);
    setErroExecucaoApi("");
  };

  if (carregando) {
    return (
      <div className="min-h-screen bg-[#0a0b12] text-slate-200 p-8 flex flex-col items-center justify-center gap-4">
        <span className="text-5xl animate-bounce">📜</span>
        <p className="text-sm text-purple-300 font-semibold">
          Carregando pergaminho da missão...
        </p>
      </div>
    );
  }

  if (erroCarregamento || !tarefa) {
    return (
      <div className="min-h-screen bg-[#0a0b12] text-slate-200 p-8 flex flex-col items-center justify-center gap-4 text-center">
        <span className="text-5xl">🚫</span>
        <h1 className="text-2xl font-bold text-white">
          Missão Indisponível
        </h1>
        <p className="text-sm text-slate-400 max-w-md">
          {erroCarregamento || "Esta tarefa não foi encontrada ou você não possui permissão para acessá-la."}
        </p>
        <div className="flex gap-3 mt-2">
          <Link
            href="/dashboard"
            className="rounded-xl bg-purple-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-purple-500 transition"
          >
            ← Voltar ao Dashboard
          </Link>
          <Link
            href="/missoes"
            className="rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-xs font-bold text-slate-200 hover:bg-white/10 transition"
          >
            🗺️ Mapa de Missões
          </Link>
        </div>
      </div>
    );
  }

  const monacoLang = MAPA_LINGUAGEM_MONACO[tarefa.linguagem] || "plaintext";

  return (
    <div className="min-h-screen bg-[#0a0b12] text-slate-100 flex flex-col">
      {/* Barra Superior */}
      <header className="border-b border-white/10 bg-[#12131f] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push("/dashboard")}
            className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-bold text-slate-300 hover:bg-white/10 hover:text-white transition"
          >
            ← Dashboard
          </button>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-purple-400">
                📜 Tarefa da Turma
              </span>
              <span className="rounded-full bg-purple-500/20 px-2.5 py-0.5 text-[11px] font-bold text-purple-300 border border-purple-500/30">
                +{tarefa.xpRecompensa} XP
              </span>
              <span className="rounded-full bg-blue-500/20 px-2.5 py-0.5 text-[11px] font-bold text-blue-300 border border-blue-500/30 uppercase">
                {tarefa.linguagem}
              </span>
              <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-slate-300">
                Nível: {tarefa.nivel} · Tipo: {tarefa.tipo}
              </span>
            </div>
            <h1 className="text-xl font-extrabold text-white mt-1">
              {tarefa.titulo}
            </h1>
          </div>
        </div>

        {/* Status do Herói & Conceito */}
        <div className="flex items-center gap-4">
          {conceitoAtual && (
            <div
              className="rounded-xl px-3.5 py-1.5 text-xs font-extrabold border"
              style={{
                backgroundColor: `${conceitoAtual.cor || "#8b5cf6"}22`,
                borderColor: conceitoAtual.cor || "#8b5cf6",
                color: conceitoAtual.cor || "#cabeff",
              }}
            >
              Conceito ETEC: {conceitoAtual.conceito} ({progresso?.melhorNota ?? resultado?.nota ?? 0} pts)
            </div>
          )}
          <div className="rounded-xl border border-white/10 bg-[#181a2a] px-4 py-2 text-xs">
            <span className="text-slate-400">Herói: </span>
            <strong className="text-white">{perfil.nome}</strong>
            <span className="mx-2 text-slate-600">|</span>
            <span className="text-amber-300 font-bold">
              Nível {perfil.nivel || 1} ({perfil.xpTotal || 0} XP)
            </span>
          </div>
        </div>
      </header>

      {/* Conteúdo Principal */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 space-y-6">
        {/* Aviso de Prazo Expirado / Bloqueio */}
        {bloqueada && (
          <div className="rounded-2xl border border-red-500/40 bg-red-950/30 p-5 text-red-200 flex items-center gap-4">
            <span className="text-3xl">🔒</span>
            <div>
              <h3 className="text-sm font-bold text-red-300">
                Tarefa Bloqueada — O prazo de entrega expirou
              </h3>
              <p className="text-xs text-red-200/80 mt-1">
                Esta tarefa tinha prazo até{" "}
                {tarefa.prazo
                  ? new Date(tarefa.prazo).toLocaleString("pt-BR")
                  : "data encerrada"}{" "}
                e não aceita novas submissões.
              </p>
            </div>
          </div>
        )}

        {/* Descrição, Regras Estáticas e Casos de Teste */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-[#151624] p-5 space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-purple-400">
              📖 Instruções da Missão
            </h2>
            <p className="text-sm text-slate-200 whitespace-pre-line leading-relaxed">
              {tarefa.descricao}
            </p>
            {tarefa.tipo === "scaffold" && (
              <p className="text-xs text-amber-300 bg-amber-500/10 border border-amber-500/30 rounded-lg px-3 py-2">
                💡 <strong>Modo Scaffold:</strong> substitua o marcador{" "}
                <code className="font-mono bg-black/40 px-1.5 py-0.5 rounded">
                  {"// SEU CODIGO AQUI"}
                </code>{" "}
                ou complete o código no editor abaixo.
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#151624] p-5 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              📊 Seu Histórico na Tarefa
            </h3>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between border-b border-white/5 pb-1.5">
                <span className="text-slate-400">Status:</span>
                <strong className="text-white uppercase">
                  {progresso?.status || "disponivel"}
                </strong>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-1.5">
                <span className="text-slate-400">Tentativas:</span>
                <strong className="text-white">{progresso?.tentativas ?? 0}</strong>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-1.5">
                <span className="text-slate-400">Melhor Nota:</span>
                <strong className="text-emerald-400">
                  {progresso?.melhorNota ?? 0} / 100
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">XP Conquistado:</span>
                <strong className="text-purple-300">
                  +{progresso?.xpGanho ?? 0} / {tarefa.xpRecompensa} XP
                </strong>
              </div>
            </div>

            {tarefa.staticRules?.length > 0 && (
              <div className="pt-2 border-t border-white/10 space-y-1.5">
                <span className="text-[11px] font-bold uppercase text-amber-300">
                  ⚡ Requisitos Obrigatórios:
                </span>
                <ul className="text-xs text-slate-300 space-y-1 list-disc pl-4">
                  {tarefa.staticRules.map((r, i) => (
                    <li key={i}>{r.message || `${r.type}: ${r.value}`}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Editor Monaco + Painel de Resultado da Execução */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Editor */}
          <div className="lg:col-span-7 flex flex-col rounded-2xl border border-white/10 bg-[#12131e] overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 bg-[#161725] px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-500/70" />
                <span className="h-3 w-3 rounded-full bg-amber-500/70" />
                <span className="h-3 w-3 rounded-full bg-emerald-500/70" />
                <span className="ml-2 font-mono text-xs text-slate-300">
                  solucao.{tarefa.linguagem === "javascript" ? "js" : tarefa.linguagem === "python" ? "py" : tarefa.linguagem === "c" ? "c" : "por"}
                </span>
              </div>
              <button
                onClick={handleRestaurar}
                className="text-xs text-slate-400 hover:text-white transition"
              >
                🔄 Restaurar Código Inicial
              </button>
            </div>

            <div className="h-[430px] w-full">
              <Editor
                height="100%"
                language={monacoLang}
                value={codigo}
                theme="vs-dark"
                onChange={(val) => setCodigo(val || "")}
                options={{
                  fontSize: 14,
                  fontFamily: "Consolas, monospace",
                  minimap: { enabled: false },
                  scrollBeyondLastLine: false,
                  lineNumbers: "on",
                  automaticLayout: true,
                  padding: { top: 12 },
                  readOnly: bloqueada,
                }}
              />
            </div>

            <div className="flex items-center justify-between border-t border-white/10 bg-[#161725] px-4 py-3">
              <span className="text-xs text-slate-400">
                A avaliação é executada em tempo real no servidor da guilda.
              </span>
              <button
                onClick={handleExecutar}
                disabled={executando || bloqueada}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-2.5 text-xs font-bold text-white shadow-lg hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                {executando ? "⏳ Executando no Servidor..." : "▶️ Executar e Avaliar"}
              </button>
            </div>
          </div>

          {/* Saída e Resultados */}
          <div className="lg:col-span-5 flex flex-col rounded-2xl border border-white/10 bg-[#0d0e17] overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 bg-[#141523] px-4 py-2.5">
              <span className="font-mono text-xs font-semibold text-slate-300">
                💻 Resultado da Avaliação
              </span>
              {resultado && (
                <span
                  className={`rounded px-2 py-0.5 text-[11px] font-bold ${
                    resultado.aprovada
                      ? "bg-emerald-500/20 text-emerald-300"
                      : "bg-red-500/20 text-red-300"
                  }`}
                >
                  {resultado.aprovada ? "✅ Aprovada!" : "❌ Requer Ajustes"}
                </span>
              )}
            </div>

            <div className="flex-1 p-4 space-y-4 overflow-y-auto max-h-[430px] min-h-[280px] text-xs">
              {erroExecucaoApi && (
                <div className="rounded-xl border border-red-500/40 bg-red-950/30 p-3 text-red-300">
                  <strong>❌ Erro ao submeter:</strong> {erroExecucaoApi}
                </div>
              )}

              {!resultado && !erroExecucaoApi && (
                <p className="text-slate-500 italic">
                  Clique em &quot;Executar e Avaliar&quot; para enviar seu código ao servidor, rodar os casos de teste e calcular sua nota e XP.
                </p>
              )}

              {resultado && (
                <>
                  {/* Resumo da Nota, Conceito e XP */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="rounded-xl border border-white/10 bg-[#151726] p-3 text-center">
                      <span className="text-[10px] text-slate-400 uppercase block">
                        Nota Obtida
                      </span>
                      <strong className="text-lg text-white">
                        {resultado.nota}%
                      </strong>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-[#151726] p-3 text-center">
                      <span className="text-[10px] text-slate-400 uppercase block">
                        Conceito
                      </span>
                      <strong
                        className="text-lg"
                        style={{ color: conceitoAtual?.cor || "#cabeff" }}
                      >
                        {conceitoAtual?.conceito || "-"}
                      </strong>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-[#151726] p-3 text-center">
                      <span className="text-[10px] text-slate-400 uppercase block">
                        XP Ganho
                      </span>
                      <strong className="text-lg text-purple-300">
                        +{resultado.xpGanho} XP
                      </strong>
                    </div>
                  </div>

                  {/* Erros de Regras Estáticas */}
                  {resultado.errosComuns?.length > 0 && (
                    <div className="rounded-xl border border-amber-500/40 bg-amber-950/30 p-3.5 space-y-1.5">
                      <strong className="text-amber-300 block">
                        ⚠️ Regras Estáticas Não Atendidas:
                      </strong>
                      <ul className="list-disc pl-4 text-amber-200 space-y-1">
                        {resultado.errosComuns.map((e, idx) => (
                          <li key={idx}>{e}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Erro de Compilação / Execução */}
                  {resultado.erroExecucao && (
                    <div className="rounded-xl border border-red-500/40 bg-red-950/30 p-3.5 space-y-1.5">
                      <strong className="text-red-300 block">
                        ❌ Erro de Compilação / Execução:
                      </strong>
                      <pre className="font-mono text-[11px] text-red-200 whitespace-pre-wrap overflow-x-auto">
                        {resultado.erroExecucao}
                      </pre>
                    </div>
                  )}

                  {/* Casos de Teste */}
                  {resultado.testes?.length > 0 && (
                    <div className="space-y-2">
                      <strong className="text-slate-300 block">
                        🧪 Casos de Teste ({resultado.testes.filter((t) => t.passou).length}/{resultado.testes.length}):
                      </strong>
                      {resultado.testes.map((tc, idx) => (
                        <div
                          key={idx}
                          className={`rounded-xl border p-3 font-mono text-[11px] space-y-1 ${
                            tc.passou
                              ? "border-emerald-500/30 bg-emerald-950/20 text-emerald-200"
                              : "border-red-500/30 bg-red-950/20 text-red-200"
                          }`}
                        >
                          <div className="flex justify-between font-sans font-bold">
                            <span>Teste #{idx + 1}</span>
                            <span>{tc.passou ? "✅ Passou" : "❌ Falhou"}</span>
                          </div>
                          {tc.input && (
                            <div>
                              <span className="text-slate-400">Entrada: </span>
                              <span>{tc.input}</span>
                            </div>
                          )}
                          <div>
                            <span className="text-slate-400">Esperado: </span>
                            <span>{tc.esperado}</span>
                          </div>
                          <div>
                            <span className="text-slate-400">Obtido: </span>
                            <span>{tc.obtido ?? "(vazio)"}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Banner de Sucesso */}
            {resultado?.aprovada && (
              <div className="border-t border-emerald-500/30 bg-emerald-950/30 p-4 flex items-center justify-between gap-3">
                <div>
                  <h4 className="text-xs font-bold text-emerald-300">
                    🎉 Missão Cumprida com Sucesso!
                  </h4>
                  <p className="text-[11px] text-slate-300 mt-0.5">
                    Nota {resultado.nota}% · +{resultado.xpGanho} XP registrados no seu perfil!
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => router.push("/missoes")}
                    className="rounded-lg border border-emerald-500/40 bg-emerald-500/20 px-3 py-1.5 text-xs font-bold text-emerald-200 hover:bg-emerald-500/30 transition"
                  >
                    🗺️ Mapa
                  </button>
                  <button
                    onClick={() => router.push("/dashboard")}
                    className="rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-500 transition"
                  >
                    Concluir →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default function DesafioTarefaPage() {
  return (
    <RequireAuth>
      {(perfil, { refreshPerfil }) => (
        <TelaDesafioTarefa perfil={perfil} refreshPerfil={refreshPerfil} />
      )}
    </RequireAuth>
  );
}
