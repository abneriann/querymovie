import React, { useState, useEffect, useCallback } from 'react';
import { StyleSheet, View, FlatList } from 'react-native';
import { Searchbar, ActivityIndicator, Text, IconButton } from 'react-native-paper';
import MovieCard from '../components/MovieCard';
import { getPopularMovies, searchMovies } from '../services/tmdb';
import { useAuth } from '../context/AuthContext';

export default function HomeScreen({ navigation }) {
  const { logout, user } = useAuth();
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  React.useLayoutEffect(() => {
    navigation.setOptions({
      title: `QueryMovie`,
      headerRight: () => (
        <View style={{ flexDirection: 'row' }}>
          <IconButton
            icon="notebook-outline"
            iconColor="#fff"
            onPress={() => navigation.navigate('MyReviews')}
          />
          <IconButton
            icon="logout"
            iconColor="#fff"
            onPress={logout}
          />
        </View>
      ),
    });
  }, [navigation, logout]);

  const fetchMovies = useCallback(async (q, p) => {
    try {
      const data = q ? await searchMovies(q, p) : await getPopularMovies(p);
      if (p === 1) {
        setMovies(data.results);
      } else {
        setMovies((prev) => [...prev, ...data.results]);
      }
      setTotalPages(data.total_pages);
    } catch (e) {
      console.error(e);
    }
  }, []);

  useEffect(() => {
    setLoading(true);
    setPage(1);
    fetchMovies(query, 1).finally(() => setLoading(false));
  }, [query, fetchMovies]);

  function handleLoadMore() {
    if (loadingMore || page >= totalPages) return;
    const next = page + 1;
    setPage(next);
    setLoadingMore(true);
    fetchMovies(query, next).finally(() => setLoadingMore(false));
  }

  function handleSearch(q) {
    setQuery(q);
  }

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder="Buscar filmes..."
        value={query}
        onChangeText={handleSearch}
        style={styles.search}
      />
      {loading ? (
        <ActivityIndicator style={styles.loader} size="large" />
      ) : movies.length === 0 ? (
        <Text style={styles.empty}>Nenhum filme encontrado</Text>
      ) : (
        <FlatList
          data={movies}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <MovieCard
              movie={item}
              onPress={() => navigation.navigate('MovieDetail', { movieId: item.id })}
            />
          )}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={loadingMore ? <ActivityIndicator style={styles.footer} /> : null}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  search: {
    margin: 12,
  },
  list: {
    paddingHorizontal: 8,
  },
  loader: {
    marginTop: 40,
  },
  empty: {
    textAlign: 'center',
    marginTop: 40,
    color: '#999',
  },
  footer: {
    paddingVertical: 16,
  },
});