"use client";

import { useState, useMemo, useCallback } from 'react';
import CourseSidebar from './CourseSidebar';
import CourseHeader from './CourseHeader';
import CourseIntroduction from './CourseIntroduction';
import LessonViewer from './LessonViewer';
import VideoTutorialSection from './VideoTutorialSection';
import ChallengeEditor from './ChallengeEditor';
import OptionalExercisesList from './OptionalExercisesList';
import AddVideoModal from './AddVideoModal';

const ABAS_SEQUENCIA = ['aula', 'video', 'desafio', 'opcionais'];

export default function CourseLayout({ curso, initialModuloId, initialAba }) {
  const modulos = curso.modulos;

  const userVideosStorageKey = `pq_user_videos_${curso.id}`;
  const progressoStorageKey = `pq_progresso_curso_${curso.id}`;

  // Estado do Módulo Ativo e Aba
  const [moduloAtivoId, setModuloAtivoId] = useState(
    initialModuloId || modulos[0]?.id || ''
  );
  const [abaAtiva, setAbaAtiva] = useState(initialAba || 'introducao');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [modalAddVideoAberto, setModalAddVideoAberto] = useState(false);

  // Vídeos personalizados do usuário (inicialização sob demanda sem efeito síncrono)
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

  // Progresso do curso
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

  // Marcar/Desmarcar módulo como concluído
  const handleToggleModuloConcluido = () => {
    if (!moduloAtual) return;
    const jaConcluido = !!progresso[moduloAtual.id]?.desafioConcluido;
    const novoProgresso = {
      ...progresso,
      [moduloAtual.id]: {
        ...progresso[moduloAtual.id],
        desafioConcluido: !jaConcluido,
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
              modulo={moduloAtual}
              onIrParaVideo={() => setAbaAtiva('video')}
              onIrParaDesafio={() => setAbaAtiva('desafio')}
            />
          )}

          {/* Aba: Vídeos Tutoriais (com criação de vídeos pelo usuário) */}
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
              curso={curso}
              modulo={moduloAtual}
              onAvancar={() => {
                handleToggleModuloConcluido();
                handleProximo();
              }}
              onVerExerciciosOpcionais={() => setAbaAtiva('opcionais')}
            />
          )}

          {/* Aba: Exercícios Opcionais */}
          {abaAtiva === 'opcionais' && moduloAtual && (
            <OptionalExercisesList curso={curso} modulo={moduloAtual} />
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
