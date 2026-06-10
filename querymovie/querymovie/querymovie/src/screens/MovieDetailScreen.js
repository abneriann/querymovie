import React, { useState, useEffect } from 'react';
import { StyleSheet, ScrollView, View, Image } from 'react-native';
import { Text, Chip, ActivityIndicator, Divider } from 'react-native-paper';
import { getMovieDetails, getImageUrl } from '../services/tmdb';
import ReviewForm from '../components/ReviewForm';

export default function MovieDetailScreen({ route }) {
  const { movieId } = route.params;
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMovieDetails(movieId)
      .then(setMovie)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [movieId]);

  if (loading) return <ActivityIndicator style={styles.loader} size="large" />;
  if (!movie) return <Text style={styles.error}>Erro ao carregar filme</Text>;

  const poster = getImageUrl(movie.poster_path);
  const backdrop = getImageUrl(movie.backdrop_path);
  const year = movie.release_date?.split('-')[0];

  return (
    <ScrollView style={styles.container}>
      {backdrop && <Image source={{ uri: backdrop }} style={styles.backdrop} />}

      <View style={styles.header}>
        {poster && <Image source={{ uri: poster }} style={styles.poster} />}
        <View style={styles.headerInfo}>
          <Text variant="titleLarge" style={styles.title}>{movie.title}</Text>
          {year && <Text style={styles.year}>{year}</Text>}
          <Text style={styles.vote}>⭐ {movie.vote_average?.toFixed(1)} / 10</Text>
          <Text style={styles.runtime}>{movie.runtime} min</Text>
        </View>
      </View>

      {movie.genres?.length > 0 && (
        <View style={styles.genres}>
          {movie.genres.map((g) => (
            <Chip key={g.id} style={styles.chip} textStyle={styles.chipText}>{g.name}</Chip>
          ))}
        </View>
      )}

      <Text variant="titleSmall" style={styles.sectionTitle}>Sinopse</Text>
      <Text style={styles.overview}>{movie.overview || 'Sinopse não disponível.'}</Text>

      <Divider style={styles.divider} />

      <ReviewForm movieId={movieId} movieTitle={movie.title} posterPath={movie.poster_path} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  loader: {
    marginTop: 40,
  },
  error: {
    textAlign: 'center',
    marginTop: 40,
    color: 'red',
  },
  backdrop: {
    width: '100%',
    height: 200,
  },
  header: {
    flexDirection: 'row',
    padding: 16,
  },
  poster: {
    width: 100,
    height: 150,
    borderRadius: 8,
    marginRight: 16,
  },
  headerInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontWeight: 'bold',
  },
  year: {
    color: '#666',
    marginTop: 4,
  },
  vote: {
    marginTop: 4,
    fontSize: 16,
  },
  runtime: {
    color: '#888',
    marginTop: 2,
  },
  genres: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 6,
  },
  chip: {
    marginBottom: 4,
  },
  chipText: {
    fontSize: 12,
  },
  sectionTitle: {
    fontWeight: 'bold',
    paddingHorizontal: 16,
    marginTop: 16,
  },
  overview: {
    padding: 16,
    lineHeight: 22,
    color: '#333',
  },
  divider: {
    marginHorizontal: 16,
  },
});
