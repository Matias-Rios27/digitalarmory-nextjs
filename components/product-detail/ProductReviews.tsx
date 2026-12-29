'use client';

import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import type { Review } from '@/lib/db';

interface ProductReviewsProps {
  productId: string;
  initialReviews: Review[];
}

function Stars({ rating }: { rating: number }) {
  return (
    <span role="img" aria-label={`${rating} de 5 estrellas`} className="flex">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star key={s} className={`w-5 h-5 stroke-ember-deep ${s <= rating ? 'fill-ember' : 'fill-none'}`} aria-hidden="true" />
      ))}
    </span>
  );
}

export default function ProductReviews({ productId, initialReviews }: ProductReviewsProps) {
  const { user, openAuthModal } = useAuth();
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setSubmittingComment(true);
    const newRev: Review = {
      id: 'rev_' + Date.now(),
      product_id: productId,
      user_name: user ? user.name : 'Usuario Anónimo',
      rating: newRating,
      comment: newComment,
      created_at: new Date().toISOString(),
    };

    setReviews([newRev, ...reviews]);
    setNewComment('');
    setSubmittingComment(false);
  };

  const average = reviews.reduce((sum, rev) => sum + rev.rating, 0) / (reviews.length || 1);

  return (
    <section className="space-y-4">
      <h2 className="text-2xl md:text-3xl">Opiniones de clientes</h2>

      {reviews.length === 0 ? (
        <p>Este producto aún no tiene opiniones.</p>
      ) : (
        <>
          <p className="flex items-center gap-2 font-bold">
            <Stars rating={Math.round(average)} />
            {average.toFixed(1).replace('.', ',')} de 5 ({reviews.length} {reviews.length === 1 ? 'opinión' : 'opiniones'})
          </p>
          <ul className="divide-y divide-parchment-line">
            {reviews.map((rev) => (
              <li key={rev.id} className="py-3">
                <p className="flex flex-wrap items-center gap-2 font-bold">
                  {rev.user_name}
                  <Stars rating={rev.rating} />
                </p>
                <p>{rev.comment}</p>
              </li>
            ))}
          </ul>
        </>
      )}

      <details>
        <summary className="btn btn-hueso list-none">Escribir una reseña</summary>
        <form onSubmit={handleAddComment} className="mt-3 max-w-xl space-y-3">
          {!user && (
            <p>
              Publicarás como anónimo.{' '}
              <button type="button" onClick={() => openAuthModal('login')} className="font-bold underline underline-offset-4 cursor-pointer">
                Inicia sesión
              </button>{' '}
              para firmar tu reseña.
            </p>
          )}

          <div className="flex flex-wrap items-center" role="group" aria-label="Puntuación">
            {[1, 2, 3, 4, 5].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setNewRating(s)}
                aria-label={`${s} estrellas`}
                aria-pressed={s === newRating}
                className="w-11 h-11 flex items-center justify-center cursor-pointer"
              >
                <Star className={`w-7 h-7 stroke-ember-deep ${s <= newRating ? 'fill-ember' : 'fill-none'}`} aria-hidden="true" />
              </button>
            ))}
          </div>

          <label className="block">
            <span className="font-bold">Tu opinión</span>
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              rows={3}
              required
              className="w-full px-4 py-2 border-ink bg-parchment-light"
            />
          </label>

          <button type="submit" disabled={submittingComment} className="btn btn-primary">Publicar Reseña</button>
        </form>
      </details>
    </section>
  );
}
