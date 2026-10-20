"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import RequireAuth from "../../components/RequireAuth";
import {
  atualizarEscala,
  atualizarTarefa,
  atualizarTurma,
  atualizarUsuario,
  criarTarefa,
  criarTurma,
  criarUsuario,
  formatarErroApi,
  getConceito,
  getConfiguracoes,
  listarProgresso,
  listarTarefas,
  listarTurmas,
  listarUsuarios,
  removerTarefa,
  removerTurma,
  removerUsuario,
} from "../../lib/api";
import "../dashboard/dashboard.css";

const ESCALA_PADRAO_FALLBACK = [
  { conceito: "I", min: 0, max: 30, cor: "#ef4444" },
  { conceito: "R", min: 30, max: 50, cor: "#f59e0b" },
  { conceito: "B", min: 50, max: 80, cor: "#3b82f6" },
  { conceito: "MB", min: 80, max: 100, cor: "#22c55e" },
];

function ConfiguracoesContent({ perfil, refreshPerfil, sair }) {
  const router = useRouter();
  const ehProfessor = perfil.role === "professor";

  const [abaAtiva, setAbaAtiva] = useState("perfil");
  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");

  // Dados gerais carregados
  const [turmas, setTurmas] = useState([]);
  const [tarefas, setTarefas] = useState([]);
  const [usuarios, setUsuarios] = useState([]);

  // Estado: Meu Perfil
  const [nomePerfil, setNomePerfil] = useState(perfil.nome || "");
  const [rmPerfil, setRmPerfil] = useState(perfil.rm || "");
  const [trilhaPerfil, setTrilhaPerfil] = useState(perfil.trilha || "iniciante");
  const [turmaPerfil, setTurmaPerfil] = useState(perfil.turmaId || "");
  const [salvandoPerfil, setSalvandoPerfil] = useState(false);

  // Estado: Escala de Notas ETEC
  const [turmaEscalaId, setTurmaEscalaId] = useState(perfil.turmaId || "");
  const [escala, setEscala] = useState(ESCALA_PADRAO_FALLBACK);
  const [salvandoEscala, setSalvandoEscala] = useState(false);
  const [notaSimulada, setNotaSimulada] = useState(85);
  const [conceitoSimulado, setConceitoSimulado] = useState(null);

  // Estado: CRUD Turmas (Professor)
  const [anoTurma, setAnoTurma] = useState(1);
  const [cursoTurma, setCursoTurma] = useState("DS");
  const [letraTurma, setLetraTurma] = useState("A");
  const [editandoTurmaId, setEditandoTurmaId] = useState(null);

  // Estado: CRUD Tarefas (Professor)
  const [editandoTarefaId, setEditandoTarefaId] = useState(null);
  const [tituloTarefa, setTituloTarefa] = useState("");
  const [descricaoTarefa, setDescricaoTarefa] = useState("");
  const [linguagemTarefa, setLinguagemTarefa] = useState("javascript");
  const [nivelTarefa, setNivelTarefa] = useState("iniciante");
  const [tipoTarefa, setTipoTarefa] = useState("scaffold");
  const [xpTarefa, setXpTarefa] = useState(100);
  const [turmasTarefa, setTurmasTarefa] = useState([]);
  const [scaffoldTarefa, setScaffoldTarefa] = useState("// SEU CODIGO AQUI\n");
  const [prazoTarefa, setPrazoTarefa] = useState("");
  const [staticRulesTarefa, setStaticRulesTarefa] = useState([]);
  const [testCasesTarefa, setTestCasesTarefa] = useState([
    { input: "", expectedOutput: "Olá, mundo!", descricao: "Saída padrão" },
  ]);
  const [progressoDaTarefaModal, setProgressoDaTarefaModal] = useState(null);

  // Estado: CRUD Usuários (Professor)
  const [editandoUid, setEditandoUid] = useState(null);
  const [nomeUser, setNomeUser] = useState("");
  const [emailUser, setEmailUser] = useState("");
  const [rmUser, setRmUser] = useState("");
  const [roleUser, setRoleUser] = useState("aluno");
  const [turmaUser, setTurmaUser] = useState("");
  const [trilhaUser, setTrilhaUser] = useState("iniciante");
  const [xpUser, setXpUser] = useState(0);

  const limparAvisos = () => {
    setMensagem("");
    setErro("");
  };

  const carregarDadosIniciais = async () => {
    try {
      const listaTurmas = await listarTurmas().catch(() => []);
      const turmasArr = Array.isArray(listaTurmas) ? listaTurmas : [];
      setTurmas(turmasArr);

      const turmaPadrao =
        perfil.turmaId || (turmasArr[0] ? turmasArr[0].turmaId : "");
      if (!turmaEscalaId && turmaPadrao) {
        setTurmaEscalaId(turmaPadrao);
      }
      if (turmasTarefa.length === 0 && turmaPadrao) {
        setTurmasTarefa([turmaPadrao]);
      }

      if (ehProfessor) {
        const [listaTarefas, listaUsers] = await Promise.all([
          listarTarefas().catch(() => []),
          listarUsuarios().catch(() => []),
        ]);
        setTarefas(Array.isArray(listaTarefas) ? listaTarefas : []);
        setUsuarios(Array.isArray(listaUsers) ? listaUsers : []);
      }
    } catch {
      // ignora erro silencioso
    }
  };

  useEffect(() => {
    let ativo = true;
    async function init() {
      try {
        const listaTurmas = await listarTurmas().catch(() => []);
        if (!ativo) return;
        const turmasArr = Array.isArray(listaTurmas) ? listaTurmas : [];
        setTurmas(turmasArr);

        const turmaPadrao =
          perfil.turmaId || (turmasArr[0] ? turmasArr[0].turmaId : "");
        setTurmaEscalaId((atual) => atual || turmaPadrao);
        setTurmasTarefa((atual) =>
          atual.length === 0 && turmaPadrao ? [turmaPadrao] : atual
        );

        if (ehProfessor) {
          const [listaTarefas, listaUsers] = await Promise.all([
            listarTarefas().catch(() => []),
            listarUsuarios().catch(() => []),
          ]);
          if (!ativo) return;
          setTarefas(Array.isArray(listaTarefas) ? listaTarefas : []);
          setUsuarios(Array.isArray(listaUsers) ? listaUsers : []);
        }
      } catch {
        // ignora erro silencioso
      }
    }
    init();
    return () => {
      ativo = false;
    };
  }, [ehProfessor, perfil.turmaId]);

  useEffect(() => {
    if (!turmaEscalaId) return;
    getConfiguracoes(turmaEscalaId)
      .then((cfg) => {
        if (cfg?.escalaDeNota?.length) {
          setEscala(cfg.escalaDeNota);
        } else {
          setEscala(ESCALA_PADRAO_FALLBACK);
        }
      })
      .catch(() => setEscala(ESCALA_PADRAO_FALLBACK));
  }, [turmaEscalaId]);

  const handleSalvarPerfil = async (e) => {
    e.preventDefault();
    limparAvisos();
    if (!/^\d{1,6}$/.test(rmPerfil.trim())) {
      setErro("O RM deve conter de 1 a 6 dígitos numéricos.");
      return;
    }
    setSalvandoPerfil(true);
    try {
      await atualizarUsuario(perfil.uid, {
        nome: nomePerfil.trim(),
        rm: rmPerfil.trim(),
        trilha: trilhaPerfil,
        turmaId: turmaPerfil || undefined,
      });
      await refreshPerfil();
      setMensagem("✅ Seu perfil foi atualizado com sucesso!");
    } catch (err) {
      setErro(formatarErroApi(err));
    } finally {
      setSalvandoPerfil(false);
    }
  };

  const handleSalvarEscala = async (e) => {
    e.preventDefault();
    if (!ehProfessor || !turmaEscalaId) return;
    limparAvisos();
    setSalvandoEscala(true);
    try {
      const payload = escala.map((f) => ({
        conceito: f.conceito,
        min: Number(f.min),
        max: Number(f.max),
        cor: f.cor,
      }));
      await atualizarEscala(turmaEscalaId, payload);
      setMensagem("✅ Escala de notas ETEC atualizada para a turma!");
    } catch (err) {
      setErro(formatarErroApi(err));
    } finally {
      setSalvandoEscala(false);
    }
  };

  const handleSimularConceito = async () => {
    if (!turmaEscalaId) return;
    try {
      const res = await getConceito(turmaEscalaId, Number(notaSimulada));
      setConceitoSimulado(res);
    } catch (err) {
      setErro(formatarErroApi(err));
    }
  };

  // ---- Handlers Turmas ----
  const handleSalvarTurma = async (e) => {
    e.preventDefault();
    limparAvisos();
    try {
      const dto = {
        ano: Number(anoTurma),
        curso: cursoTurma.trim(),
        letra: letraTurma,
        professorId: perfil.uid,
      };
      if (editandoTurmaId) {
        await atualizarTurma(editandoTurmaId, dto);
        setMensagem("✅ Turma atualizada com sucesso!");
      } else {
        await criarTurma(dto);
        setMensagem("✅ Nova turma criada com sucesso!");
      }
      setEditandoTurmaId(null);
      await carregarDadosIniciais();
    } catch (err) {
      setErro(formatarErroApi(err));
    }
  };

  const handleDeletarTurma = async (turmaId) => {
    limparAvisos();
    try {
      await removerTurma(turmaId);
      setMensagem("🗑️ Turma removida com sucesso.");
      await carregarDadosIniciais();
    } catch (err) {
      setErro(formatarErroApi(err));
    }
  };

  // ---- Handlers Tarefas ----
  const toggleTurmaNaTarefa = (id) => {
    setTurmasTarefa((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const handleSalvarTarefa = async (e) => {
    e.preventDefault();
    limparAvisos();
    if (turmasTarefa.length === 0) {
      setErro("Selecione pelo menos uma turma para vincular a tarefa.");
      return;
    }
    try {
      const dto = {
        titulo: tituloTarefa.trim(),
        descricao: descricaoTarefa.trim(),
        linguagem: linguagemTarefa,
        nivel: nivelTarefa,
        tipo: tipoTarefa,
        turmaIds: turmasTarefa,
        professorId: perfil.uid,
        xpRecompensa: Number(xpTarefa),
        scaffoldCode:
          tipoTarefa === "scaffold" && scaffoldTarefa.trim()
            ? scaffoldTarefa
            : null,
        prazo: prazoTarefa ? new Date(prazoTarefa).toISOString() : null,
        staticRules: staticRulesTarefa
          .filter((r) => r.value?.trim() && r.message?.trim())
          .map((r) => ({
            type: r.type,
            value: r.value.trim(),
            message: r.message.trim(),
            ...(r.type === "min_occurrences"
              ? { count: Number(r.count || 1) }
              : {}),
          })),
        testCases: testCasesTarefa
          .filter((tc) => tc.expectedOutput?.trim() !== "")
          .map((tc) => ({
            input: tc.input || "",
            expectedOutput: tc.expectedOutput,
            ...(tc.descricao ? { descricao: tc.descricao } : {}),
          })),
      };

      if (editandoTarefaId) {
        await atualizarTarefa(editandoTarefaId, dto);
        setMensagem("✅ Tarefa atualizada com sucesso!");
      } else {
        await criarTarefa(dto);
        setMensagem("✅ Nova tarefa criada e atribuída aos alunos da turma!");
      }

      setEditandoTarefaId(null);
      setTituloTarefa("");
      setDescricaoTarefa("");
      await carregarDadosIniciais();
    } catch (err) {
      setErro(formatarErroApi(err));
    }
  };

  const iniciarEdicaoTarefa = (t) => {
    setEditandoTarefaId(t.tarefaId);
    setTituloTarefa(t.titulo || "");
    setDescricaoTarefa(t.descricao || "");
    setLinguagemTarefa(t.linguagem || "javascript");
    setNivelTarefa(t.nivel || "iniciante");
    setTipoTarefa(t.tipo || "scaffold");
    setXpTarefa(t.xpRecompensa ?? 100);
    setTurmasTarefa(Array.isArray(t.turmaIds) ? t.turmaIds : []);
    setScaffoldTarefa(t.scaffoldCode || "// SEU CODIGO AQUI\n");
    setPrazoTarefa(
      t.prazo ? new Date(t.prazo).toISOString().slice(0, 16) : "",
    );
    setStaticRulesTarefa(Array.isArray(t.staticRules) ? t.staticRules : []);
    setTestCasesTarefa(Array.isArray(t.testCases) ? t.testCases : []);
  };

  const handleDeletarTarefa = async (id) => {
    limparAvisos();
    try {
      await removerTarefa(id);
      setMensagem("🗑️ Tarefa removida com sucesso.");
      await carregarDadosIniciais();
    } catch (err) {
      setErro(formatarErroApi(err));
    }
  };

  const handleVerProgressoTarefa = async (tarefa) => {
    try {
      const lista = await listarProgresso(undefined, tarefa.tarefaId);
      setProgressoDaTarefaModal({
        tarefa,
        lista: Array.isArray(lista) ? lista : [],
      });
    } catch (err) {
      setErro(formatarErroApi(err));
    }
  };

  // ---- Handlers Usuários ----
  const handleSalvarUsuario = async (e) => {
    e.preventDefault();
    limparAvisos();
    if (!/^\d{1,6}$/.test(rmUser.trim())) {
      setErro("RM deve conter de 1 a 6 dígitos.");
      return;
    }
    try {
      const dto = {
        nome: nomeUser.trim(),
        email: emailUser.trim(),
        rm: rmUser.trim(),
        role: roleUser,
        turmaId: turmaUser || undefined,
        trilha: trilhaUser,
        xpTotal: Number(xpUser || 0),
      };
      if (editandoUid) {
        await atualizarUsuario(editandoUid, dto);
        setMensagem("✅ Usuário atualizado com sucesso!");
      } else {
        await criarUsuario(dto);
        setMensagem("✅ Perfil de usuário criado no Firestore!");
      }
      setEditandoUid(null);
      setNomeUser("");
      setEmailUser("");
      setRmUser("");
      setXpUser(0);
      await carregarDadosIniciais();
    } catch (err) {
      setErro(formatarErroApi(err));
    }
  };

  const handleDeletarUsuario = async (uid) => {
    limparAvisos();
    try {
      await removerUsuario(uid);
      setMensagem("🗑️ Usuário removido com sucesso.");
      await carregarDadosIniciais();
    } catch (err) {
      setErro(formatarErroApi(err));
    }
  };

  async function handleSair() {
    await sair();
    router.replace("/login");
  }

  const inputStyle = {
    background: "#12131d",
    border: "1px solid #484554",
    borderRadius: "10px",
    padding: "10px 12px",
    color: "#fff",
    width: "100%",
    fontSize: "13px",
  };

  return (
    <main className="dashboard-page">
      <aside className="sidebar">
        <h1>Programmer&apos;s Quest</h1>

        <div className="perfil">
          <div className="avatar">🧙‍♂️</div>
          <div>
            <h2>Nível {perfil.nivel || 1}</h2>
            <p>
              {perfil.nome} · {perfil.xpTotal || 0} XP
            </p>
            <p>🔥 Streak: {perfil.streak || 0} dias</p>
          </div>
        </div>

        <button className="daily-btn" onClick={handleSair}>
          🚪 Sair
        </button>

        <nav>
          <Link href="/dashboard">🏠 Início</Link>
          <Link href="/trilhas">📚 Trilhas</Link>
          <Link href="/missoes">🗺️ Missões</Link>
          <Link href="/aprendizado">📖 Aprendizado</Link>
          <Link href="/inventario">🎒 Inventário</Link>
          <Link href="/ranking">🏆 Ranking</Link>
          <Link href="/configuracoes" className="active">
            ⚙️ Configurações
          </Link>
        </nav>
      </aside>

      <section className="content">
        <header className="hero-status" style={{ alignItems: "center" }}>
          <div>
            <h2>⚙️ Configurações &amp; Gestão</h2>
            <p>
              {ehProfessor
                ? "Painel Mestre do Professor — gerencie turmas, tarefas, alunos e escala de notas ETEC."
                : "Gerencie seus dados de herói, sua turma e consulte a escala de conceitos ETEC."}
            </p>
          </div>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <button
              onClick={() => {
                setAbaAtiva("perfil");
                limparAvisos();
              }}
              style={{
                background: abaAtiva === "perfil" ? "#5d3fd3" : "#333440",
                color: "#fff",
                border: "none",
                borderRadius: "10px",
                padding: "10px 14px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              👤 Meu Perfil
            </button>
            <button
              onClick={() => {
                setAbaAtiva("escala");
                limparAvisos();
              }}
              style={{
                background: abaAtiva === "escala" ? "#5d3fd3" : "#333440",
                color: "#fff",
                border: "none",
                borderRadius: "10px",
                padding: "10px 14px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              📊 Escala ETEC
            </button>
            {ehProfessor && (
              <>
                <button
                  onClick={() => {
                    setAbaAtiva("turmas");
                    limparAvisos();
                  }}
                  style={{
                    background: abaAtiva === "turmas" ? "#5d3fd3" : "#333440",
                    color: "#fff",
                    border: "none",
                    borderRadius: "10px",
                    padding: "10px 14px",
                    fontWeight: "bold",
                    cursor: "pointer",
                  }}
                >
                  🏫 Turmas ({turmas.length})
                </button>
                <button
                  onClick={() => {
                    setAbaAtiva("tarefas");
                    limparAvisos();
                  }}
                  style={{
                    background: abaAtiva === "tarefas" ? "#5d3fd3" : "#333440",
                    color: "#fff",
                    border: "none",
                    borderRadius: "10px",
                    padding: "10px 14px",
                    fontWeight: "bold",
                    cursor: "pointer",
                  }}
                >
                  📜 Tarefas ({tarefas.length})
                </button>
                <button
                  onClick={() => {
                    setAbaAtiva("usuarios");
                    limparAvisos();
                  }}
                  style={{
                    background: abaAtiva === "usuarios" ? "#5d3fd3" : "#333440",
                    color: "#fff",
                    border: "none",
                    borderRadius: "10px",
                    padding: "10px 14px",
                    fontWeight: "bold",
                    cursor: "pointer",
                  }}
                >
                  👥 Alunos &amp; Usuários ({usuarios.length})
                </button>
              </>
            )}
          </div>
        </header>

        {mensagem && (
          <div
            style={{
              background: "rgba(34, 197, 94, 0.15)",
              border: "1px solid rgba(34, 197, 94, 0.4)",
              color: "#86efac",
              padding: "12px 16px",
              borderRadius: "12px",
              marginBottom: "20px",
              fontSize: "14px",
            }}
          >
            {mensagem}
          </div>
        )}

        {erro && (
          <div
            style={{
              background: "rgba(239, 68, 68, 0.15)",
              border: "1px solid rgba(239, 68, 68, 0.4)",
              color: "#fca5a5",
              padding: "12px 16px",
              borderRadius: "12px",
              marginBottom: "20px",
              fontSize: "14px",
            }}
          >
            ❌ {erro}
          </div>
        )}

        {/* ABA 1: MEU PERFIL */}
        {abaAtiva === "perfil" && (
          <div className="panel-card" style={{ maxWidth: "620px" }}>
            <h3>👤 Dados do Seu Herói</h3>
            <form
              onSubmit={handleSalvarPerfil}
              style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "14px" }}
            >
              <div>
                <label style={{ display: "block", marginBottom: "4px", fontSize: "13px", color: "#cabeff" }}>
                  Nome Completo
                </label>
                <input
                  style={inputStyle}
                  value={nomePerfil}
                  onChange={(e) => setNomePerfil(e.target.value)}
                  required
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div>
                  <label style={{ display: "block", marginBottom: "4px", fontSize: "13px", color: "#cabeff" }}>
                    RM (1 a 6 dígitos)
                  </label>
                  <input
                    style={inputStyle}
                    value={rmPerfil}
                    maxLength={6}
                    onChange={(e) =>
                      setRmPerfil(e.target.value.replace(/\D/g, "").slice(0, 6))
                    }
                    required
                  />
                </div>
                <div>
                  <label style={{ display: "block", marginBottom: "4px", fontSize: "13px", color: "#cabeff" }}>
                    Papel no Reino
                  </label>
                  <input
                    style={{ ...inputStyle, opacity: 0.7 }}
                    value={perfil.role === "professor" ? "Professor (Mestre)" : "Aluno (Herói)"}
                    disabled
                  />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div>
                  <label style={{ display: "block", marginBottom: "4px", fontSize: "13px", color: "#cabeff" }}>
                    Turma Vinculada
                  </label>
                  <select
                    style={inputStyle}
                    value={turmaPerfil}
                    onChange={(e) => setTurmaPerfil(e.target.value)}
                  >
                    <option value="">Sem turma</option>
                    {turmas.map((t) => (
                      <option key={t.turmaId} value={t.turmaId}>
                        {t.nome}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ display: "block", marginBottom: "4px", fontSize: "13px", color: "#cabeff" }}>
                    Nível de Trilha
                  </label>
                  <select
                    style={inputStyle}
                    value={trilhaPerfil}
                    onChange={(e) => setTrilhaPerfil(e.target.value)}
                  >
                    <option value="iniciante">Iniciante</option>
                    <option value="intermediario">Intermediário</option>
                    <option value="avancado">Avançado</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={salvandoPerfil}
                style={{ background: "#5d3fd3", color: "#fff", marginTop: "8px" }}
              >
                {salvandoPerfil ? "Salvando..." : "💾 Salvar Alterações do Perfil"}
              </button>
            </form>
          </div>
        )}

        {/* ABA 2: ESCALA DE NOTAS ETEC */}
        {abaAtiva === "escala" && (
          <div className="grid">
            <div className="panel-card">
              <h3>📊 Escala de Conceitos ETEC por Turma</h3>
              <p style={{ marginBottom: "14px" }}>
                A ETEC converte a pontuação de 0 a 100 nas menções I (Insatisfatório), R (Regular), B (Bom) e MB (Muito Bom).
              </p>

              <div style={{ marginBottom: "16px" }}>
                <label style={{ display: "block", marginBottom: "6px", fontSize: "13px", color: "#cabeff" }}>
                  Selecionar Turma:
                </label>
                <select
                  style={inputStyle}
                  value={turmaEscalaId}
                  onChange={(e) => setTurmaEscalaId(e.target.value)}
                >
                  {turmas.map((t) => (
                    <option key={t.turmaId} value={t.turmaId}>
                      {t.nome}
                    </option>
                  ))}
                </select>
              </div>

              <form onSubmit={handleSalvarEscala}>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {escala.map((faixa, idx) => (
                    <div
                      key={faixa.conceito}
                      style={{
                        display: "grid",
                        gridTemplateColumns: "70px 1fr 1fr 70px",
                        gap: "10px",
                        alignItems: "center",
                        background: "rgba(255,255,255,0.04)",
                        padding: "10px 14px",
                        borderRadius: "12px",
                        borderLeft: `4px solid ${faixa.cor}`,
                      }}
                    >
                      <strong style={{ color: faixa.cor, fontSize: "18px" }}>
                        {faixa.conceito}
                      </strong>
                      <div>
                        <small style={{ color: "#9b96ad", display: "block" }}>Mínimo</small>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          style={inputStyle}
                          value={faixa.min}
                          disabled={!ehProfessor}
                          onChange={(e) => {
                            const copia = [...escala];
                            copia[idx] = { ...copia[idx], min: Number(e.target.value) };
                            setEscala(copia);
                          }}
                        />
                      </div>
                      <div>
                        <small style={{ color: "#9b96ad", display: "block" }}>Máximo</small>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          style={inputStyle}
                          value={faixa.max}
                          disabled={!ehProfessor}
                          onChange={(e) => {
                            const copia = [...escala];
                            copia[idx] = { ...copia[idx], max: Number(e.target.value) };
                            setEscala(copia);
                          }}
                        />
                      </div>
                      <div>
                        <small style={{ color: "#9b96ad", display: "block" }}>Cor</small>
                        <input
                          type="color"
                          value={faixa.cor}
                          disabled={!ehProfessor}
                          onChange={(e) => {
                            const copia = [...escala];
                            copia[idx] = { ...copia[idx], cor: e.target.value };
                            setEscala(copia);
                          }}
                          style={{
                            width: "100%",
                            height: "36px",
                            border: "none",
                            background: "transparent",
                            cursor: ehProfessor ? "pointer" : "default",
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {ehProfessor && (
                  <button
                    type="submit"
                    disabled={salvandoEscala}
                    style={{ background: "#5d3fd3", color: "#fff", marginTop: "16px" }}
                  >
                    {salvandoEscala ? "Salvando..." : "💾 Salvar Escala da Turma"}
                  </button>
                )}
              </form>
            </div>

            <div className="panel-card">
              <h3>🧪 Simulador de Nota → Conceito</h3>
              <p style={{ marginBottom: "12px" }}>
                Consulte qual conceito uma nota (0 a 100) recebe nesta turma diretamente na API:
              </p>
              <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <input
                  type="number"
                  min="0"
                  max="100"
                  style={inputStyle}
                  value={notaSimulada}
                  onChange={(e) => setNotaSimulada(e.target.value)}
                />
                <button
                  type="button"
                  onClick={handleSimularConceito}
                  style={{ marginTop: 0, width: "auto", padding: "10px 18px", background: "#5d3fd3", color: "#fff" }}
                >
                  Consultar
                </button>
              </div>
              {conceitoSimulado && (
                <div
                  style={{
                    marginTop: "16px",
                    padding: "16px",
                    borderRadius: "12px",
                    background: `${conceitoSimulado.cor}20`,
                    border: `1px solid ${conceitoSimulado.cor}`,
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontSize: "13px", color: "#c9c4d7" }}>
                    Nota {conceitoSimulado.nota} corresponde a:
                  </div>
                  <div
                    style={{
                      fontSize: "28px",
                      fontWeight: "bold",
                      color: conceitoSimulado.cor,
                      marginTop: "4px",
                    }}
                  >
                    Conceito {conceitoSimulado.conceito}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ABA 3: CRUD TURMAS (PROFESSOR) */}
        {ehProfessor && abaAtiva === "turmas" && (
          <div className="grid">
            <div className="panel-card">
              <h3>🏫 Turmas Cadastradas ({turmas.length})</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "12px" }}>
                {turmas.map((t) => (
                  <div
                    key={t.turmaId}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      background: "rgba(255,255,255,0.04)",
                      padding: "12px 16px",
                      borderRadius: "12px",
                    }}
                  >
                    <div>
                      <strong style={{ color: "#cabeff" }}>{t.nome}</strong>
                      <div style={{ fontSize: "12px", color: "#9b96ad" }}>
                        ID: {t.turmaId} · {t.ano}º Ano · Curso {t.curso} · Turma {t.letra}
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <button
                        type="button"
                        onClick={() => {
                          setEditandoTurmaId(t.turmaId);
                          setAnoTurma(t.ano);
                          setCursoTurma(t.curso);
                          setLetraTurma(t.letra);
                        }}
                        style={{ marginTop: 0, width: "auto", padding: "8px 12px", background: "#5d3fd3", color: "#fff" }}
                      >
                        ✏️ Editar
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeletarTurma(t.turmaId)}
                        style={{ marginTop: 0, width: "auto", padding: "8px 12px", background: "#ef4444", color: "#fff" }}
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="panel-card">
              <h3>{editandoTurmaId ? "✏️ Editar Turma" : "➕ Nova Turma"}</h3>
              <form
                onSubmit={handleSalvarTurma}
                style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "12px" }}
              >
                <div>
                  <label style={{ fontSize: "13px", color: "#cabeff" }}>Série / Ano</label>
                  <select
                    style={inputStyle}
                    value={anoTurma}
                    onChange={(e) => setAnoTurma(Number(e.target.value))}
                  >
                    <option value={1}>1º Ano</option>
                    <option value={2}>2º Ano</option>
                    <option value={3}>3º Ano</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: "13px", color: "#cabeff" }}>Curso (ex: DS)</label>
                  <input
                    style={inputStyle}
                    value={cursoTurma}
                    onChange={(e) => setCursoTurma(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label style={{ fontSize: "13px", color: "#cabeff" }}>Turma (A ou B)</label>
                  <select
                    style={inputStyle}
                    value={letraTurma}
                    onChange={(e) => setLetraTurma(e.target.value)}
                  >
                    <option value="A">Turma A</option>
                    <option value="B">Turma B</option>
                  </select>
                </div>

                <button type="submit" style={{ background: "#5d3fd3", color: "#fff" }}>
                  {editandoTurmaId ? "💾 Atualizar Turma" : "➕ Criar Turma"}
                </button>
                {editandoTurmaId && (
                  <button
                    type="button"
                    onClick={() => setEditandoTurmaId(null)}
                    style={{ background: "#333440", color: "#fff", marginTop: "4px" }}
                  >
                    Cancelar Edição
                  </button>
                )}
              </form>
            </div>
          </div>
        )}

        {/* ABA 4: CRUD TAREFAS (PROFESSOR) */}
        {ehProfessor && abaAtiva === "tarefas" && (
          <div className="grid">
            <div className="panel-card">
              <h3>📜 Tarefas Cadastradas ({tarefas.length})</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "12px" }}>
                {tarefas.map((t) => (
                  <div
                    key={t.tarefaId}
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      padding: "14px",
                      borderRadius: "12px",
                      border: "1px solid rgba(202,190,255,0.12)",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "8px" }}>
                      <div>
                        <strong style={{ color: "#cabeff", fontSize: "16px" }}>{t.titulo}</strong>
                        <p style={{ fontSize: "13px", marginTop: "4px" }}>{t.descricao}</p>
                        <div style={{ fontSize: "12px", color: "#ffdb3c", marginTop: "6px" }}>
                          {t.linguagem.toUpperCase()} · {t.tipo} · {t.nivel} · +{t.xpRecompensa} XP
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                        <button
                          type="button"
                          onClick={() => router.push(`/trilhas/tarefa/${t.tarefaId}`)}
                          style={{ marginTop: 0, width: "auto", padding: "6px 10px", background: "#22c55e", color: "#0c0d18", fontSize: "12px" }}
                        >
                          ▶️ Testar
                        </button>
                        <button
                          type="button"
                          onClick={() => handleVerProgressoTarefa(t)}
                          style={{ marginTop: 0, width: "auto", padding: "6px 10px", background: "#3b82f6", color: "#fff", fontSize: "12px" }}
                        >
                          📊 Entregas
                        </button>
                        <button
                          type="button"
                          onClick={() => iniciarEdicaoTarefa(t)}
                          style={{ marginTop: 0, width: "auto", padding: "6px 10px", background: "#5d3fd3", color: "#fff", fontSize: "12px" }}
                        >
                          ✏️
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeletarTarefa(t.tarefaId)}
                          style={{ marginTop: 0, width: "auto", padding: "6px 10px", background: "#ef4444", color: "#fff", fontSize: "12px" }}
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="panel-card">
              <h3>{editandoTarefaId ? "✏️ Editar Tarefa" : "➕ Criar Nova Tarefa"}</h3>
              <form
                onSubmit={handleSalvarTarefa}
                style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "12px" }}
              >
                <input
                  style={inputStyle}
                  placeholder="Título da Tarefa"
                  value={tituloTarefa}
                  onChange={(e) => setTituloTarefa(e.target.value)}
                  required
                />
                <textarea
                  style={{ ...inputStyle, minHeight: "70px" }}
                  placeholder="Descrição e enunciado para o aluno"
                  value={descricaoTarefa}
                  onChange={(e) => setDescricaoTarefa(e.target.value)}
                  required
                />

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                  <div>
                    <label style={{ fontSize: "12px", color: "#cabeff" }}>Linguagem</label>
                    <select
                      style={inputStyle}
                      value={linguagemTarefa}
                      onChange={(e) => setLinguagemTarefa(e.target.value)}
                    >
                      <option value="javascript">JavaScript (Node)</option>
                      <option value="c">Linguagem C (GCC)</option>
                      <option value="python">Python 3</option>
                      <option value="portugol">Portugol</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: "12px", color: "#cabeff" }}>Nível</label>
                    <select
                      style={inputStyle}
                      value={nivelTarefa}
                      onChange={(e) => setNivelTarefa(e.target.value)}
                    >
                      <option value="iniciante">Iniciante</option>
                      <option value="intermediario">Intermediário</option>
                      <option value="avancado">Avançado</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                  <div>
                    <label style={{ fontSize: "12px", color: "#cabeff" }}>Tipo</label>
                    <select
                      style={inputStyle}
                      value={tipoTarefa}
                      onChange={(e) => setTipoTarefa(e.target.value)}
                    >
                      <option value="scaffold">Scaffold (Completar)</option>
                      <option value="codigo-livre">Código Livre</option>
                      <option value="correcao">Correção de Bugs</option>
                      <option value="fill-in">Fill-in</option>
                      <option value="quiz">Quiz</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: "12px", color: "#cabeff" }}>Recompensa XP</label>
                    <input
                      type="number"
                      min="0"
                      style={inputStyle}
                      value={xpTarefa}
                      onChange={(e) => setXpTarefa(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label style={{ fontSize: "12px", color: "#cabeff", display: "block", marginBottom: "4px" }}>
                    Turmas Vinculadas:
                  </label>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    {turmas.map((t) => (
                      <label
                        key={t.turmaId}
                        style={{
                          fontSize: "12px",
                          background: turmasTarefa.includes(t.turmaId)
                            ? "#5d3fd3"
                            : "#12131d",
                          padding: "6px 10px",
                          borderRadius: "8px",
                          cursor: "pointer",
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={turmasTarefa.includes(t.turmaId)}
                          onChange={() => toggleTurmaNaTarefa(t.turmaId)}
                          style={{ marginRight: "6px" }}
                        />
                        {t.nome}
                      </label>
                    ))}
                  </div>
                </div>

                {tipoTarefa === "scaffold" && (
                  <div>
                    <label style={{ fontSize: "12px", color: "#cabeff" }}>
                      Código Inicial (use // SEU CODIGO AQUI)
                    </label>
                    <textarea
                      style={{ ...inputStyle, fontFamily: "monospace", minHeight: "90px" }}
                      value={scaffoldTarefa}
                      onChange={(e) => setScaffoldTarefa(e.target.value)}
                    />
                  </div>
                )}

                <div>
                  <label style={{ fontSize: "12px", color: "#cabeff" }}>Prazo (Opcional)</label>
                  <input
                    type="datetime-local"
                    style={inputStyle}
                    value={prazoTarefa}
                    onChange={(e) => setPrazoTarefa(e.target.value)}
                  />
                </div>

                {/* Test Cases */}
                <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "8px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <label style={{ fontSize: "12px", color: "#ffdb3c", fontWeight: "bold" }}>
                      🧪 Casos de Teste ({testCasesTarefa.length})
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        setTestCasesTarefa([
                          ...testCasesTarefa,
                          { input: "", expectedOutput: "", descricao: "" },
                        ])
                      }
                      style={{ marginTop: 0, width: "auto", padding: "4px 8px", fontSize: "11px", background: "#333440", color: "#fff" }}
                    >
                      + Teste
                    </button>
                  </div>
                  {testCasesTarefa.map((tc, idx) => (
                    <div
                      key={idx}
                      style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: "6px", marginTop: "6px" }}
                    >
                      <input
                        style={inputStyle}
                        placeholder="Entrada (stdin)"
                        value={tc.input}
                        onChange={(e) => {
                          const c = [...testCasesTarefa];
                          c[idx] = { ...c[idx], input: e.target.value };
                          setTestCasesTarefa(c);
                        }}
                      />
                      <input
                        style={inputStyle}
                        placeholder="Saída Esperada (stdout)"
                        value={tc.expectedOutput}
                        onChange={(e) => {
                          const c = [...testCasesTarefa];
                          c[idx] = { ...c[idx], expectedOutput: e.target.value };
                          setTestCasesTarefa(c);
                        }}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setTestCasesTarefa(testCasesTarefa.filter((_, i) => i !== idx))
                        }
                        style={{ marginTop: 0, width: "auto", padding: "6px 10px", background: "#ef4444", color: "#fff" }}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>

                <button type="submit" style={{ background: "#5d3fd3", color: "#fff" }}>
                  {editandoTarefaId ? "💾 Salvar Tarefa" : "➕ Publicar Tarefa"}
                </button>
                {editandoTarefaId && (
                  <button
                    type="button"
                    onClick={() => setEditandoTarefaId(null)}
                    style={{ background: "#333440", color: "#fff", marginTop: "4px" }}
                  >
                    Cancelar Edição
                  </button>
                )}
              </form>
            </div>
          </div>
        )}

        {/* ABA 5: CRUD USUÁRIOS (PROFESSOR) */}
        {ehProfessor && abaAtiva === "usuarios" && (
          <div className="grid">
            <div className="panel-card">
              <h3>👥 Usuários do Reino ({usuarios.length})</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "12px" }}>
                {usuarios.map((u) => (
                  <div
                    key={u.uid}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      background: "rgba(255,255,255,0.04)",
                      padding: "12px 14px",
                      borderRadius: "12px",
                    }}
                  >
                    <div>
                      <strong style={{ color: "#cabeff" }}>{u.nome}</strong>{" "}
                      <span style={{ fontSize: "11px", color: "#ffdb3c" }}>
                        ({u.role.toUpperCase()})
                      </span>
                      <div style={{ fontSize: "12px", color: "#9b96ad" }}>
                        RM: {u.rm} · {u.email} · Nível {u.nivel || 1} ({u.xpTotal || 0} XP)
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: "6px" }}>
                      <button
                        type="button"
                        onClick={() => {
                          setEditandoUid(u.uid);
                          setNomeUser(u.nome || "");
                          setEmailUser(u.email || "");
                          setRmUser(u.rm || "");
                          setRoleUser(u.role || "aluno");
                          setTurmaUser(u.turmaId || "");
                          setTrilhaUser(u.trilha || "iniciante");
                          setXpUser(u.xpTotal || 0);
                        }}
                        style={{ marginTop: 0, width: "auto", padding: "6px 10px", background: "#5d3fd3", color: "#fff", fontSize: "12px" }}
                      >
                        ✏️
                      </button>
                      {u.uid !== perfil.uid && (
                        <button
                          type="button"
                          onClick={() => handleDeletarUsuario(u.uid)}
                          style={{ marginTop: 0, width: "auto", padding: "6px 10px", background: "#ef4444", color: "#fff", fontSize: "12px" }}
                        >
                          🗑️
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="panel-card">
              <h3>{editandoUid ? "✏️ Editar Usuário" : "➕ Cadastrar Perfil de Usuário"}</h3>
              <form
                onSubmit={handleSalvarUsuario}
                style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "12px" }}
              >
                <input
                  style={inputStyle}
                  placeholder="Nome Completo"
                  value={nomeUser}
                  onChange={(e) => setNomeUser(e.target.value)}
                  required
                />
                <input
                  style={inputStyle}
                  type="email"
                  placeholder="E-mail"
                  value={emailUser}
                  onChange={(e) => setEmailUser(e.target.value)}
                  required
                />
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                  <input
                    style={inputStyle}
                    placeholder="RM (até 6 dígitos)"
                    value={rmUser}
                    maxLength={6}
                    onChange={(e) =>
                      setRmUser(e.target.value.replace(/\D/g, "").slice(0, 6))
                    }
                    required
                  />
                  <select
                    style={inputStyle}
                    value={roleUser}
                    onChange={(e) => setRoleUser(e.target.value)}
                  >
                    <option value="aluno">Aluno</option>
                    <option value="professor">Professor</option>
                  </select>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                  <select
                    style={inputStyle}
                    value={turmaUser}
                    onChange={(e) => setTurmaUser(e.target.value)}
                  >
                    <option value="">Sem turma</option>
                    {turmas.map((t) => (
                      <option key={t.turmaId} value={t.turmaId}>
                        {t.nome}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    min="0"
                    style={inputStyle}
                    placeholder="XP Total"
                    value={xpUser}
                    onChange={(e) => setXpUser(e.target.value)}
                  />
                </div>

                <button type="submit" style={{ background: "#5d3fd3", color: "#fff" }}>
                  {editandoUid ? "💾 Atualizar Usuário" : "➕ Criar Perfil"}
                </button>
                {editandoUid && (
                  <button
                    type="button"
                    onClick={() => setEditandoUid(null)}
                    style={{ background: "#333440", color: "#fff", marginTop: "4px" }}
                  >
                    Cancelar
                  </button>
                )}
              </form>
            </div>
          </div>
        )}
      </section>

      {/* Modal de entregas de uma tarefa */}
      {progressoDaTarefaModal && (
        <div
          className="popup-bg"
          onClick={() => setProgressoDaTarefaModal(null)}
        >
          <div
            className="popup-card"
            style={{ maxWidth: "560px" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-btn"
              onClick={() => setProgressoDaTarefaModal(null)}
            >
              ✕
            </button>
            <h2>📊 Entregas: {progressoDaTarefaModal.tarefa.titulo}</h2>
            {progressoDaTarefaModal.lista.length === 0 ? (
              <p>Nenhum progresso registrado para esta tarefa ainda.</p>
            ) : (
              <div
                style={{
                  maxHeight: "320px",
                  overflowY: "auto",
                  textAlign: "left",
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                  marginBottom: "16px",
                }}
              >
                {progressoDaTarefaModal.lista.map((p) => {
                  const alunoObj = usuarios.find((u) => u.uid === p.alunoId);
                  return (
                    <div
                      key={p.progressoId}
                      style={{
                        background: "rgba(255,255,255,0.05)",
                        padding: "10px 12px",
                        borderRadius: "10px",
                        fontSize: "13px",
                      }}
                    >
                      <strong style={{ display: "inline", color: "#cabeff" }}>
                        {alunoObj ? `${alunoObj.nome} (RM ${alunoObj.rm})` : p.alunoId}
                      </strong>
                      <div style={{ color: "#c9c4d7", marginTop: "4px" }}>
                        Status: <strong>{p.status}</strong> · Nota:{" "}
                        <strong>{p.melhorNota}%</strong> · Tentativas:{" "}
                        {p.tentativas} · XP: +{p.xpGanho}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
            <button onClick={() => setProgressoDaTarefaModal(null)}>
              Fechar
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

export default function ConfiguracoesPage() {
  return (
    <RequireAuth>
      {(perfil, { refreshPerfil, sair }) => (
        <ConfiguracoesContent
          perfil={perfil}
          refreshPerfil={refreshPerfil}
          sair={sair}
        />
      )}
    </RequireAuth>
  );
}
