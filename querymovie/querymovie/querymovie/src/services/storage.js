import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = '@querymovie_reviews'; // mantida a chave original

// Busca TODAS as reviews (de todos os usuários)
export async function getReviews() {
  const json = await AsyncStorage.getItem(KEY);
  return json ? JSON.parse(json) : [];
}

// Salva a lista completa (usado pelo ReviewContext atualizado)
export async function saveAllReviews(reviews) {
  await AsyncStorage.setItem(KEY, JSON.stringify(reviews));
  return reviews;
}

// Salva ou atualiza uma review (compatibilidade com código existente)
export async function saveReview(review) {
  const reviews = await getReviews();
  const index = reviews.findIndex(
    (r) => r.movieId === review.movieId && r.userId === review.userId
  );
  if (index >= 0) {
    reviews[index] = review; // atualiza existente
  } else {
    reviews.unshift(review); // adiciona no topo
  }
  await AsyncStorage.setItem(KEY, JSON.stringify(reviews));
  return reviews;
}

// Deleta review de um usuário específico para um filme
export async function deleteReview(movieId, userId) {
  const reviews = await getReviews();
  const filtered = reviews.filter(
    (r) => !(r.movieId === movieId && r.userId === userId)
  );
  await AsyncStorage.setItem(KEY, JSON.stringify(filtered));
  return filtered;
}