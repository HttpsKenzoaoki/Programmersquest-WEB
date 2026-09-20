"use client";

import { useState } from 'react';

function extrairEmbedUrl(url) {
  if (!url) return '';
  if (url.includes('/embed/')) return url;

  const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]+)/);
  if (ytMatch && ytMatch[1]) {
    return `https://www.youtube.com/embed/${ytMatch[1]}?rel=0`;
  }

  const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch && vimeoMatch[1]) {
    return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
  }

  return url;
}

function NotesEditor({ storageKey }) {
  const [anotacoes, setAnotacoes] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(storageKey) || '';
    }
    return '';
  });
  const [salvoStatus, setSalvoStatus] = useState(false);

  const handleSalvarAnotacoes = (texto) => {
    setAnotacoes(texto);
    if (typeof window !== 'undefined') {
      localStorage.setItem(storageKey, texto);
      setSalvoStatus(true);
      setTimeout(() => setSalvoStatus(false), 2000);
    }
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#141521] p-5">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-sm">📝</span>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
            Minhas Anotações de Estudo
          </h4>
        </div>
        {salvoStatus && (
          <span className="text-[11px] text-emerald-400 animate-pulse">
            ✓ Salvo automaticamente
          </span>
        )}
      </div>
      <textarea
        rows={4}
        value={anotacoes}
        onChange={(e) => handleSalvarAnotacoes(e.target.value)}
        placeholder="Escreva aqui anotações importantes sobre o vídeo, timestamps (ex: 02:15 macete do loop) ou lembretes para você mesmo..."
        className="w-full rounded-xl border border-white/10 bg-[#0e0f17] p-3.5 text-xs text-slate-200 placeholder-slate-500 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500 resize-none leading-relaxed"
      />
      <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
        <span>Suas notas são salvas localmente no seu dispositivo.</span>
        <span>{anotacoes.length} caracteres</span>
      </div>
    </div>
  );
}

export default function VideoTutorialSection({
  modulo,
  videosCustomizados,
  onAbrirModalAdd,
  onRemoverVideoCustomizado,
  cursoId,
}) {
  const todosVideos = [
    ...(modulo.videos || []).map((v) => ({ ...v, ehPadrao: true })),
    ...videosCustomizados.filter((v) => v.moduloId === modulo.id),
  ];

  const [videoAtivoIndex, setVideoAtivoIndex] = useState(0);

  const videoAtual = todosVideos[videoAtivoIndex] || todosVideos[0];
  const storageKey = `pq_anotacoes_${cursoId}_${modulo.id}_${videoAtual?.id || 'default'}`;

  const embedUrl = videoAtual ? extrairEmbedUrl(videoAtual.url) : '';
  const ehEmbedIframe = embedUrl.includes('youtube.com') || embedUrl.includes('vimeo.com');

  return (
    <div className="space-y-6">
      {/* Barra de Ação Superior */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-purple-500/20 bg-gradient-to-r from-purple-900/20 via-[#161725] to-[#12131d] p-5">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-purple-400">
            📺 Sala de Tutoriais em Vídeo
          </span>
          <h2 className="text-xl font-extrabold text-white">
            Módulo {modulo.numero}: {modulo.titulo}
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Assista aos tutoriais ou adicione vídeos próprios para guiar seus estudos!
          </p>
        </div>

        <button
          onClick={onAbrirModalAdd}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-purple-950/40 hover:brightness-110 active:scale-95 transition"
        >
          ➕ Adicionar Meu Próprio Vídeo
        </button>
      </div>

      {todosVideos.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#141521] p-12 text-center">
          <span className="text-5xl mb-3">🎬</span>
          <h3 className="text-lg font-bold text-white">Nenhum vídeo cadastrado neste módulo</h3>
          <p className="text-xs text-slate-400 max-w-sm mt-1 mb-5">
            Você pode anexar vídeos tutoriais do YouTube, links de videoaulas ou suas próprias gravações!
          </p>
          <button
            onClick={onAbrirModalAdd}
            className="rounded-xl bg-purple-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-purple-500 transition"
          >
            Adicionar Primeiro Vídeo Tutorial
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Player Principal */}
          <div className="lg:col-span-2 space-y-4">
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-purple-500/20 bg-black shadow-2xl">
              {ehEmbedIframe ? (
                <iframe
                  src={embedUrl}
                  title={videoAtual?.titulo || 'Vídeo Tutorial'}
                  className="h-full w-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video
                  src={videoAtual?.url}
                  controls
                  className="h-full w-full bg-black object-contain"
                >
                  Seu navegador não suporta a tag de vídeo.
                </video>
              )}
            </div>

            {/* Metadados do Vídeo Atual */}
            <div className="rounded-2xl border border-white/10 bg-[#161725] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    {videoAtual?.ehUsuario ? (
                      <span className="rounded-full bg-amber-400/20 px-2.5 py-0.5 text-[11px] font-bold text-amber-300 border border-amber-400/30">
                        ⭐ MEU VÍDEO TUTORIAL
                      </span>
                    ) : (
                      <span className="rounded-full bg-indigo-500/20 px-2.5 py-0.5 text-[11px] font-bold text-indigo-300 border border-indigo-500/30">
                        📚 TUTORIAL OFICIAL
                      </span>
                    )}
                    <span className="text-xs text-slate-400">⏱️ {videoAtual?.duracao || 'Aula'}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white">{videoAtual?.titulo}</h3>
                </div>

                {videoAtual?.ehUsuario && (
                  <button
                    onClick={() => onRemoverVideoCustomizado(videoAtual.id)}
                    className="flex items-center gap-1.5 rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-1.5 text-xs font-semibold text-red-300 hover:bg-red-500/20 transition"
                  >
                    🗑️ Excluir Vídeo
                  </button>
                )}
              </div>

              {videoAtual?.descricao && (
                <p className="mt-3 text-xs text-slate-300 leading-relaxed border-t border-white/5 pt-3">
                  {videoAtual.descricao}
                </p>
              )}
            </div>

            {/* Bloco de Anotações com Chave Dinâmica para Reset Automático */}
            <NotesEditor key={storageKey} storageKey={storageKey} />
          </div>

          {/* Playlist Lateral de Vídeos */}
          <div className="space-y-3">
            <div className="flex items-center justify-between px-1">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Playlist do Módulo ({todosVideos.length})
              </h4>
              <span className="text-[11px] text-purple-400">
                {todosVideos.filter((v) => v.ehUsuario).length} personalizável(is)
              </span>
            </div>

            <div className="space-y-2.5 max-h-[640px] overflow-y-auto pr-1">
              {todosVideos.map((video, idx) => {
                const ativo = idx === videoAtivoIndex;
                return (
                  <div
                    key={video.id || idx}
                    onClick={() => setVideoAtivoIndex(idx)}
                    className={`group relative cursor-pointer rounded-xl border p-3.5 transition-all ${
                      ativo
                        ? 'border-purple-500 bg-purple-950/30 shadow-lg shadow-purple-950/50'
                        : 'border-white/5 bg-[#161724] hover:border-purple-500/30 hover:bg-[#1b1d2c]'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm ${
                          ativo
                            ? 'bg-purple-600 text-white font-bold'
                            : 'bg-white/5 text-slate-400 group-hover:text-purple-400'
                        }`}
                      >
                        {ativo ? '▶' : idx + 1}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 mb-1">
                          {video.ehUsuario ? (
                            <span className="rounded bg-amber-400/20 px-1.5 py-0.2 text-[10px] font-bold text-amber-300">
                              Meu Vídeo
                            </span>
                          ) : (
                            <span className="rounded bg-indigo-500/20 px-1.5 py-0.2 text-[10px] font-bold text-indigo-300">
                              Oficial
                            </span>
                          )}
                          <span className="text-[11px] text-slate-500">{video.duracao}</span>
                        </div>
                        <h5
                          className={`truncate text-xs font-semibold ${
                            ativo ? 'text-white' : 'text-slate-300 group-hover:text-white'
                          }`}
                        >
                          {video.titulo}
                        </h5>
                        <p className="line-clamp-2 text-[11px] text-slate-400 mt-1">
                          {video.descricao || 'Sem descrição'}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="rounded-xl border border-purple-500/10 bg-purple-950/20 p-4 text-[11px] text-slate-400 leading-relaxed">
              💡 <strong>Dica de Mestre:</strong> Você pode adicionar quantos tutoriais quiser clicando em{' '}
              <strong className="text-purple-300">&quot;Adicionar Meu Próprio Vídeo&quot;</strong>. Ideal para guardar resumos do YouTube, resoluções de exercícios ou gravações de aulas!
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
