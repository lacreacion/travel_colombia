'use client';

import React, { useState } from 'react';
import { X, Star, MessageSquare, Send, User } from 'lucide-react';
import { CommentItem } from '@/data/interactivePlacesData';

interface CommentsModalProps {
  isOpen: boolean;
  onClose: () => void;
  placeName: string;
  initialComments?: CommentItem[];
}

export default function CommentsModal({
  isOpen,
  onClose,
  placeName,
  initialComments = [],
}: CommentsModalProps) {
  const [comments, setComments] = useState<CommentItem[]>(() => {
    if (initialComments.length > 0) return initialComments;
    return [
      { id: '1', author: 'Andrés Felipe', rating: 5, date: 'Hace 3 días', comment: 'Lugar increíble, superó todas mis expectativas. La atención es de primera calidad.' },
      { id: '2', author: 'Carolina Mejía', rating: 4.8, date: 'Hace 1 semana', comment: 'Muy recomendado si visitas esta ciudad. Fácil de llegar y muy seguro.' },
    ];
  });

  const [authorName, setAuthorName] = useState('');
  const [rating, setRating] = useState(5);
  const [commentText, setCommentText] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    const newComment: CommentItem = {
      id: String(Date.now()),
      author: authorName.trim() || 'Viajero anónimo',
      rating,
      date: 'Recién publicado',
      comment: commentText.trim(),
    };

    setComments([newComment, ...comments]);
    setCommentText('');
    setAuthorName('');
  };

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-xl rounded-[2rem] shadow-2xl overflow-hidden flex flex-col max-h-[85vh] border border-slate-200 animate-in zoom-in-95 duration-200">
        
        {/* Cabecera */}
        <div className="px-6 py-4 bg-gradient-to-r from-red-700 via-rose-600 to-red-800 text-white flex items-center justify-between shrink-0 shadow-md">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-white/10 rounded-full">
              <MessageSquare className="w-5 h-5 text-yellow-300" />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-rose-200">Experiencias y Reseñas</p>
              <h3 className="text-lg font-black text-white truncate max-w-[340px]">{placeName}</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Contenido scrolleable */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 bg-slate-50">
          
          {/* Lista de comentarios */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-600">
              Comentarios de la comunidad ({comments.length})
            </h4>

            {comments.map((c) => (
              <div key={c.id} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-red-100 text-red-700 font-black flex items-center justify-center text-xs">
                      {c.author.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-xs font-black text-slate-800">{c.author}</p>
                      <p className="text-[10px] text-slate-400 font-semibold">{c.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 bg-yellow-50 px-2 py-0.5 rounded-full border border-yellow-200">
                    <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-500" />
                    <span className="text-xs font-black text-yellow-700">{c.rating}</span>
                  </div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed font-medium pl-10">
                  {c.comment}
                </p>
              </div>
            ))}
          </div>

          {/* Formulario para dejar comentario */}
          <form onSubmit={handleSubmit} className="bg-white p-5 rounded-2xl border border-red-200 shadow-sm space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-red-900">
              ¿Visitaste este lugar? Comparte tu experiencia
            </h4>

            <div>
              <label className="text-[11px] font-bold text-slate-500 block mb-1">Tu nombre o apodo</label>
              <input
                type="text"
                placeholder="Ej. Juan Pérez"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-red-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-500 block mb-1">Calificación</label>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="cursor-pointer transition-transform hover:scale-125"
                  >
                    <Star
                      className={`w-5 h-5 ${
                        star <= rating
                          ? 'fill-yellow-400 text-yellow-500'
                          : 'text-slate-300'
                      }`}
                    />
                  </button>
                ))}
                <span className="text-xs font-bold text-slate-700 ml-2">{rating}.0 / 5.0</span>
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-500 block mb-1">Tu opinión</label>
              <textarea
                rows={3}
                required
                placeholder="Cuéntale a otros viajeros qué tal estuvo la comida, los precios, el ambiente..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:border-red-600 focus:outline-none resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-black uppercase tracking-wider shadow-md flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Publicar Comentario</span>
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}

