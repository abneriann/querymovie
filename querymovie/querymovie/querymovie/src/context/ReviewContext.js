import React, { createContext, useContext, useState, useEffect } from 'react';
import * as storage from '../services/storage';
import { useAuth } from './AuthContext';

const ReviewContext = createContext();

export function ReviewProvider({ children }) {
  const { user } = useAuth();
  const [reviews, setReviews] = useState([]);

  // Recarrega as reviews sempre que o usuário logado mudar
  useEffect(() => {
    if (user) {
      storage.getReviews().then((all) => {
        // Filtra só as reviews do usuário atual
        setReviews(all.filter((r) => r.userId === user.id));
      });
    } else {
      setReviews([]);
    }
  }, [user]);

  async function addReview(review) {
    // Salva com o userId do usuário logado
    const reviewWithUser = {
      ...review,
      userId: user.id,
      createdAt: new Date().toISOString(),
    };

    // Pega todas as reviews (de todos os usuários) e adiciona a nova
    const all = await storage.getReviews();
    // Remove review anterior do mesmo usuário para o mesmo filme, se existir
    const filtered = all.filter(
      (r) => !(r.movieId === review.movieId && r.userId === user.id)
    );
    const updated = [...filtered, reviewWithUser];
    await storage.saveAllReviews(updated);

    // Atualiza o estado local só com as reviews do usuário atual
    setReviews(updated.filter((r) => r.userId === user.id));
  }

  async function removeReview(movieId) {
    const all = await storage.getReviews();
    const updated = all.filter(
      (r) => !(r.movieId === movieId && r.userId === user.id)
    );
    await storage.saveAllReviews(updated);
    setReviews(updated.filter((r) => r.userId === user.id));
  }

  function getReviewForMovie(movieId) {
    return reviews.find((r) => r.movieId === movieId) || null;
  }

  return (
    <ReviewContext.Provider value={{ reviews, addReview, removeReview, getReviewForMovie }}>
      {children}
    </ReviewContext.Provider>
  );
}

export function useReviews() {
  return useContext(ReviewContext);
}