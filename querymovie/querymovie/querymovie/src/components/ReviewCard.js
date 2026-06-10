import React from 'react';
import { StyleSheet, View, Image } from 'react-native';
import { Card, Text, IconButton } from 'react-native-paper';
import { getImageUrl } from '../services/tmdb';

export default function ReviewCard({ review, onPress, onDelete }) {
  const poster = getImageUrl(review.posterPath);

  return (
    <Card style={styles.card} onPress={onPress}>
      <View style={styles.row}>
        {poster && <Image source={{ uri: poster }} style={styles.poster} />}
        <View style={styles.info}>
          <Text variant="titleSmall" numberOfLines={1} style={styles.title}>
            {review.movieTitle}
          </Text>
          <Text style={styles.rating}>{'★'.repeat(review.rating)}{'☆'.repeat(10 - review.rating)} {review.rating}/10</Text>
          <Text numberOfLines={2} style={styles.text}>{review.text}</Text>
          <Text style={styles.date}>
            {new Date(review.createdAt).toLocaleDateString('pt-BR')}
          </Text>
        </View>
        <IconButton icon="delete-outline" size={20} onPress={onDelete} />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginVertical: 6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
  },
  poster: {
    width: 50,
    height: 75,
    borderRadius: 4,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  title: {
    fontWeight: 'bold',
  },
  rating: {
    color: '#f5c518',
    fontSize: 12,
    marginVertical: 2,
  },
  text: {
    fontSize: 12,
    color: '#666',
  },
  date: {
    fontSize: 10,
    color: '#999',
    marginTop: 2,
  },
});
