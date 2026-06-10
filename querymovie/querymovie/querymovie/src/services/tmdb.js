const API_KEY = '5b8653e2699d96d8422051f8fa16bf47'; // Substitua pela sua chave do TMDB
const BASE_URL = 'https://api.themoviedb.org/3';

export function getImageUrl(path) {
  if (!path) return null;
  return `https://image.tmdb.org/t/p/w500${path}`;
}

export async function getPopularMovies(page = 1) {
  const res = await fetch(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=pt-BR&page=${page}`
  );
  const data = await res.json();
  if (!res.ok) throw new Error(data.status_message || 'Erro ao buscar filmes');
  return data;
}

export async function searchMovies(query, page = 1) {
  const res = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&language=pt-BR&query=${encodeURIComponent(query)}&page=${page}`
  );
  const data = await res.json();
  if (!res.ok) throw new Error(data.status_message || 'Erro ao buscar filmes');
  return data;
}

export async function getMovieDetails(movieId) {
  const res = await fetch(
    `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&language=pt-BR&append_to_response=credits`
  );
  const data = await res.json();
  if (!res.ok) throw new Error(data.status_message || 'Erro ao buscar detalhes');
  return data;
}
