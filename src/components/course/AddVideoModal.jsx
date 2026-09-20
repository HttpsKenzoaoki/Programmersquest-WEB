"use client";

import { useState } from 'react';

export default function AddVideoModal({ isOpen, onClose, onAddVideo, modulos, moduloAtualId }) {
  const [titulo, setTitulo] = useState('');
  const [url, setUrl] = useState('');
  const [moduloId, setModuloId] = useState(moduloAtualId || (modulos[0]?.id ?? ''));
  const [descricao, setDescricao] = useState('');
  const [erro, setErro] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!titulo.trim()) {
      setErro('Por favor, informe um título para o vídeo.');
      return;
    }
    if (!url.trim()) {
      setErro('Por favor, informe o link do vídeo.');
      return;
    }

    onAddVideo({
      id: `user-video-${Date.now()}`,
      titulo: titulo.trim(),
      url: url.trim(),
      moduloId,
      descricao: descricao.trim(),
      autor: 'Meu Tutorial Pessoal',
      duracao: 'Personalizado',
      ehUsuario: true,
      criadoEm: new Date().toLocaleDateString('pt-BR'),
    });

    setTitulo('');
    setUrl('');
    setDescricao('');
    setErro('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-lg rounded-2xl border border-purple-500/30 bg-[#161722] p-6 shadow-2xl text-slate-100 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between border-b border-purple-500/20 pb-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600/20 text-2xl border border-purple-500/30">
              📺
            </span>
            <div>
              <h3 className="text-lg font-bold text-white">Adicionar Meu Vídeo Tutorial</h3>
              <p className="text-xs text-slate-400">Guarde seus tutoriais favoritos ou grave os seus próprios</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/5 hover:text-white transition"
          >
            ✕
          </button>
        </div>

        {erro && (
          <div className="mt-4 rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-300">
            ⚠️ {erro}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Título do Vídeo Tutorial *
            </label>
            <input
              type="text"
              placeholder="Ex: Como eu entendi Loops com exemplos práticos"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#0e0f17] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Link do Vídeo (YouTube, Vimeo ou MP4) *
            </label>
            <input
              type="text"
              placeholder="https://www.youtube.com/watch?v=... ou link direto"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#0e0f17] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
              required
            />
            <span className="mt-1 block text-[11px] text-slate-400">
              💡 Aceita links normais do YouTube (ex: youtube.com/watch?v=... ou youtu.be/...)
            </span>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Módulo Relacionado
            </label>
            <select
              value={moduloId}
              onChange={(e) => setModuloId(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#0e0f17] px-4 py-2.5 text-sm text-white focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
            >
              {modulos.map((m) => (
                <option key={m.id} value={m.id} className="bg-[#161722] text-white">
                  Módulo {m.numero}: {m.titulo}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Minhas Anotações / Descrição (Opcional)
            </label>
            <textarea
              rows={3}
              placeholder="Ex: Minuto 03:20 explica a sintaxe do for. Prestar atenção no incremento."
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#0e0f17] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500 resize-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2 border-t border-purple-500/20">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl px-4 py-2 text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white transition"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-purple-900/30 hover:brightness-110 active:scale-95 transition"
            >
              💾 Salvar Meu Vídeo
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
