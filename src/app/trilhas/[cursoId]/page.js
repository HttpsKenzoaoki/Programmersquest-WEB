"use client";

import { Suspense } from 'react';
import { useParams, useSearchParams, notFound } from 'next/navigation';
import { obterCurso } from '@/data/courses';
import CourseLayout from '@/components/course/CourseLayout';
import RequireAuth from '@/components/RequireAuth';

function CourseContent() {
  const params = useParams();
  const searchParams = useSearchParams();

  const cursoId = params?.cursoId ? String(params.cursoId).toLowerCase() : '';
  const curso = obterCurso(cursoId);

  if (!curso) {
    notFound();
  }

  const moduloParam = searchParams.get('modulo');
  const abaParam = searchParams.get('aba') || searchParams.get('tipo');

  let abaMapeada = 'introducao';
  if (abaParam === 'aula' || abaParam === 'licao') abaMapeada = 'aula';
  else if (abaParam === 'video' || abaParam === 'tutorial') abaMapeada = 'video';
  else if (abaParam === 'desafio' || abaParam === 'pratica') abaMapeada = 'desafio';
  else if (abaParam === 'opcionais' || abaParam === 'exercicios') abaMapeada = 'opcionais';
  else if (moduloParam) abaMapeada = 'aula';

  return (
    <CourseLayout
      curso={curso}
      initialModuloId={moduloParam}
      initialAba={abaMapeada}
    />
  );
}

export default function CursoPage() {
  return (
    <RequireAuth>
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-[#0a0b12] text-white">
            <div className="text-center space-y-3">
              <span className="text-4xl animate-bounce block">🧙‍♂️</span>
              <p className="text-sm text-slate-400">Carregando conteúdos da trilha...</p>
            </div>
          </div>
        }
      >
        <CourseContent />
      </Suspense>
    </RequireAuth>
  );
}
