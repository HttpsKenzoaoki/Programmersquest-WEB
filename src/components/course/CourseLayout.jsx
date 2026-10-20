"use client";

import { useState, useMemo, useCallback, useEffect } from 'react';
import CourseSidebar from './CourseSidebar';
import CourseHeader from './CourseHeader';
import CourseIntroduction from './CourseIntroduction';
import LessonViewer from './LessonViewer';
import VideoTutorialSection from './VideoTutorialSection';
import ChallengeEditor from './ChallengeEditor';
import OptionalExercisesList from './OptionalExercisesList';
import AddVideoModal from './AddVideoModal';
import { usePerfil } from '../../context/PerfilContext';
import { listarProgresso, salvarProgressoAtividade } from '../../lib/api';

const ABAS_SEQUENCIA = ['aula', 'video', 'desafio', 'opcionais'];

export default function CourseLayout({ curso, initialModuloId, initialAba }) {
  const modulos = curso.modulos;
  const { perfil, refreshPerfil } = usePerfil();

  const userVideosStorageKey = `pq_user_videos_${curso.id}`;
  const progressoStorageKey = `pq_progresso_curso_${curso.id}`;

  // Estado do Módulo Ativo e Aba
  const [moduloAtivoId, setModuloAtivoId] = useState(
    initialModuloId || modulos[0]?.id || ''
  );
  const [abaAtiva, setAbaAtiva] = useState(initialAba || 'introducao');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [modalAddVideoAberto, setModalAddVideoAberto] = useState(false);
  const [progressoBackend, setProgressoBackend] = useState([]);

  // Vídeos personalizados do usuário
  const [videosCustomizados, setVideosCustomizados] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        return JSON.parse(localStorage.getItem(userVideosStorageKey) || '[]');
      } catch {
        return [];
      }
    }
    return [];
  });

  // Progresso do curso (sincronizado entre localStorage e API Firestore)
  const [progresso, setProgresso] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        return JSON.parse(localStorage.getItem(progressoStorageKey) || '{}');
      } catch {
        return {};
      }
    }
    return {};
  });

  useEffect(() => {
    if (!perfil?.uid) return;
    let ativo = true;
    async function sincronizarDoBackend() {
      try {
        const lista = await listarProgresso(perfil.uid);
        if (!ativo || !Array.isArray(lista)) return;
        setProgressoBackend(lista);

        const prefixoModulo = `trilha_${curso.id}_`;
        const prefixoQuiz = `quiz_${curso.id}_`;

        setProgresso((prev) => {
          const combinado = { ...prev };
          lista.forEach((p) => {
            if (p.tarefaId?.startsWith(prefixoModulo) && p.status === 'concluida') {
              const modId = p.tarefaId.slice(prefixoModulo.length);
              combinado[modId] = {
                ...(combinado[modId] || {}),
                desafioConcluido: true,
                xpGanho: p.xpGanho,
                melhorNota: p.melhorNota,
              };
            }
            if (p.tarefaId?.startsWith(prefixoQuiz) && p.status === 'concluida') {
              const modId = p.tarefaId.slice(prefixoQuiz.length);
              combinado[modId] = {
                ...(combinado[modId] || {}),
                quizConcluido: true,
              };
            }
          });
          if (typeof window !== 'undefined') {
            localStorage.setItem(progressoStorageKey, JSON.stringify(combinado));
          }
          return combinado;
        });
      } catch {
        // mantém cache local caso offline
      }
    }
    sincronizarDoBackend();
    return () => {
      ativo = false;
    };
  }, [perfil?.uid, curso.id, progressoStorageKey]);

  // Contagem de vídeos do usuário por módulo para mostrar na sidebar
  const userVideosCountPorModulo = useMemo(() => {
    const mapa = {};
    videosCustomizados.forEach((v) => {
      mapa[v.moduloId] = (mapa[v.moduloId] || 0) + 1;
    });
    return mapa;
  }, [videosCustomizados]);

  // Adicionar vídeo tutorial
  const handleAddVideo = (novoVideo) => {
    const atualizados = [novoVideo, ...videosCustomizados];
    setVideosCustomizados(atualizados);
    if (typeof window !== 'undefined') {
      localStorage.setItem(userVideosStorageKey, JSON.stringify(atualizados));
    }
  };

  // Remover vídeo tutorial do usuário
  const handleRemoverVideo = (videoId) => {
    const filtrados = videosCustomizados.filter((v) => v.id !== videoId);
    setVideosCustomizados(filtrados);
    if (typeof window !== 'undefined') {
      localStorage.setItem(userVideosStorageKey, JSON.stringify(filtrados));
    }
  };

  const moduloAtual = modulos.find((m) => m.id === moduloAtivoId) || modulos[0];
  const moduloAtualIdx = modulos.findIndex((m) => m.id === moduloAtivoId);

  // Marcar módulo como concluído no estado e no backend
  const marcarModuloConcluido = useCallback(
    async (modAlvo = moduloAtual) => {
      if (!modAlvo) return;
      const novoProgresso = {
        ...progresso,
        [modAlvo.id]: {
          ...progresso[modAlvo.id],
          desafioConcluido: true,
        },
      };
      setProgresso(novoProgresso);
      if (typeof window !== 'undefined') {
        localStorage.setItem(progressoStorageKey, JSON.stringify(novoProgresso));
      }

      if (perfil?.uid) {
        try {
          await salvarProgressoAtividade({
            alunoId: perfil.uid,
            tarefaId: `trilha_${curso.id}_${modAlvo.id}`,
            status: 'concluida',
            melhorNota: 100,
            xpGanho: modAlvo.desafio?.xp || modAlvo.xpModulo || 150,
          });
          await refreshPerfil();
        } catch {
          // salvo localmente
        }
      }
    },
    [moduloAtual, progresso, progressoStorageKey, perfil, curso.id, refreshPerfil]
  );

  // Marcar/Desmarcar módulo como concluído pelo botão do cabeçalho
  const handleToggleModuloConcluido = async () => {
    if (!moduloAtual) return;
    const jaConcluido = !!progresso[moduloAtual.id]?.desafioConcluido;
    if (!jaConcluido) {
      await marcarModuloConcluido(moduloAtual);
      return;
    }
    const novoProgresso = {
      ...progresso,
      [moduloAtual.id]: {
        ...progresso[moduloAtual.id],
        desafioConcluido: false,
      },
    };
    setProgresso(novoProgresso);
    if (typeof window !== 'undefined') {
      localStorage.setItem(progressoStorageKey, JSON.stringify(novoProgresso));
    }
  };

  // Navegar para módulo e aba
  const handleNavegar = (modId, aba) => {
    if (modId) {
      setModuloAtivoId(modId);
    }
    setAbaAtiva(aba || 'aula');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Lógica de Próximo / Anterior inteligente entre abas e módulos
  const handleProximo = useCallback(() => {
    if (abaAtiva === 'introducao') {
      setModuloAtivoId(modulos[0]?.id);
      setAbaAtiva('aula');
      return;
    }

    const abaIdx = ABAS_SEQUENCIA.indexOf(abaAtiva);
    if (abaIdx < ABAS_SEQUENCIA.length - 1) {
      setAbaAtiva(ABAS_SEQUENCIA[abaIdx + 1]);
    } else {
      if (moduloAtualIdx < modulos.length - 1) {
        setModuloAtivoId(modulos[moduloAtualIdx + 1].id);
        setAbaAtiva('aula');
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [abaAtiva, moduloAtualIdx, modulos]);

  const handleAnterior = useCallback(() => {
    if (abaAtiva === 'introducao') return;

    const abaIdx = ABAS_SEQUENCIA.indexOf(abaAtiva);
    if (abaIdx > 0) {
      setAbaAtiva(ABAS_SEQUENCIA[abaIdx - 1]);
    } else {
      if (moduloAtualIdx > 0) {
        setModuloAtivoId(modulos[moduloAtualIdx - 1].id);
        setAbaAtiva('desafio');
      } else {
        setAbaAtiva('introducao');
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [abaAtiva, moduloAtualIdx, modulos]);

  const temAnterior = abaAtiva !== 'introducao';
  const temProximo =
    abaAtiva === 'introducao' ||
    moduloAtualIdx < modulos.length - 1 ||
    abaAtiva !== 'opcionais';

  return (
    <div className="flex min-h-screen bg-[#0a0b12] text-slate-100 antialiased font-sans">
      {/* Barra Lateral do Curso */}
      <CourseSidebar
        curso={curso}
        moduloAtivoId={moduloAtivoId}
        abaAtiva={abaAtiva}
        onNavegar={handleNavegar}
        progresso={progresso}
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        userVideosCountPorModulo={userVideosCountPorModulo}
      />

      {/* Área Central de Conteúdo */}
      <div className="flex-1 flex flex-col min-w-0">
        <CourseHeader
          curso={curso}
          modulo={moduloAtual}
          abaAtiva={abaAtiva}
          onMudarAba={(novaAba) => setAbaAtiva(novaAba)}
          onAnterior={handleAnterior}
          onProximo={handleProximo}
          temAnterior={temAnterior}
          temProximo={temProximo}
          moduloConcluido={!!progresso[moduloAtual?.id]?.desafioConcluido}
          onToggleConcluido={handleToggleModuloConcluido}
          onAbrirModalAddVideo={() => setModalAddVideoAberto(true)}
          perfil={perfil}
        />

        <main className="flex-1 p-6 md:p-10 max-w-6xl w-full mx-auto">
          {/* Aba: Introdução & Ementa */}
          {abaAtiva === 'introducao' && (
            <CourseIntroduction
              curso={curso}
              onIniciarTrilha={() => handleNavegar(modulos[0]?.id, 'aula')}
              onNavegarParaModulo={(mId, aba) => handleNavegar(mId, aba)}
            />
          )}

          {/* Aba: Aula Teórica */}
          {abaAtiva === 'aula' && moduloAtual && (
            <LessonViewer
              key={moduloAtual.id}
              curso={curso}
              modulo={moduloAtual}
              onIrParaVideo={() => setAbaAtiva('video')}
              onIrParaDesafio={() => setAbaAtiva('desafio')}
            />
          )}

          {/* Aba: Vídeos Tutoriais */}
          {abaAtiva === 'video' && moduloAtual && (
            <VideoTutorialSection
              modulo={moduloAtual}
              videosCustomizados={videosCustomizados}
              onAbrirModalAdd={() => setModalAddVideoAberto(true)}
              onRemoverVideoCustomizado={handleRemoverVideo}
              cursoId={curso.id}
            />
          )}

          {/* Aba: Desafio Prático Principal */}
          {abaAtiva === 'desafio' && moduloAtual && (
            <ChallengeEditor
              key={moduloAtual.id}
              curso={curso}
              modulo={moduloAtual}
              onConcluirDesafio={() => marcarModuloConcluido(moduloAtual)}
              onAvancar={() => {
                marcarModuloConcluido(moduloAtual);
                handleProximo();
              }}
              onVerExerciciosOpcionais={() => setAbaAtiva('opcionais')}
            />
          )}

          {/* Aba: Exercícios Opcionais */}
          {abaAtiva === 'opcionais' && moduloAtual && (
            <OptionalExercisesList
              key={moduloAtual.id}
              curso={curso}
              modulo={moduloAtual}
              progressoBackend={progressoBackend}
            />
          )}
        </main>
      </div>

      {/* Modal para Adicionar Vídeo Tutorial Próprio */}
      <AddVideoModal
        isOpen={modalAddVideoAberto}
        onClose={() => setModalAddVideoAberto(false)}
        onAddVideo={handleAddVideo}
        modulos={modulos}
        moduloAtualId={moduloAtivoId}
      />
    </div>
  );
}
