import React from 'react';
import { StyleSheet, FlatList, View } from 'react-native';
import { Text } from 'react-native-paper';
import ReviewCard from '../components/ReviewCard';
import { useReviews } from '../context/ReviewContext';

export default function MyReviewsScreen({ navigation }) {
  const { reviews, removeReview } = useReviews();

  if (reviews.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>Nenhuma avaliação ainda.</Text>
        <Text style={styles.emptyHint}>Avalie filmes para vê-los aqui!</Text>
      </View>
    );
  }

  return (
    <FlatList
      style={styles.container}
      data={reviews}
      keyExtractor={(item) => item.movieId.toString()}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <ReviewCard
          review={item}
          onPress={() => navigation.navigate('MovieDetail', { movieId: item.movieId })}
          onDelete={() => removeReview(item.movieId)}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  list: {
    paddingVertical: 8,
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
  },
  emptyHint: {
    fontSize: 14,
    color: '#999',
    marginTop: 4,
  },
});
