'use client';

import { useRoute } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import { format } from 'date-fns';
import { id as localeId } from 'date-fns/locale';
import { Article } from '../../../shared/schema'; // Pastikan path ini sesuai struktur projectmu

export default function NewsDetail() {
  const [match, params] = useRoute("/berita/:id");
  const id = params?.id;

  const { data: article, isLoading, error } = useQuery<Article>({
    queryKey: ['article', id],
    queryFn: async () => {
      const res = await fetch(`/api/articles/${id}`);
      if (!res.ok) throw new Error('Gagal memuat artikel');
      return res.json();
    },
    enabled: !!id,
  });

  if (isLoading) return <p className="text-center py-10">Memuat artikel...</p>;
  if (error || !article) return <p className="text-center py-10 text-red-500">Gagal memuat artikel.</p>;

  return (
    <div className="container mx-auto px-4 py-10 max-w-4xl">
      <h1 className="text-3xl font-bold mb-4">{article.title}</h1>
      <p className="text-sm text-gray-500 mb-6 flex justify-between flex-wrap gap-2">
        <span>
          {format(new Date(article.publishedAt), 'dd MMMM yyyy', { locale: localeId })} | {article.category}
        </span>
        <span className="ml-auto text-right">Penulis: {article.writer ?? '-'}</span>
      </p>

      {article.imageUrl && (
        <img 
          src={article.imageUrl} 
          alt={article.title} 
          className="w-full rounded-lg mb-6" />
      )}
      <div
        className="prose prose-lg max-w-4xl mx-auto text-justify text-neutral-800"
        dangerouslySetInnerHTML={{ __html: article.content }}
      />
    </div>
  );
}
