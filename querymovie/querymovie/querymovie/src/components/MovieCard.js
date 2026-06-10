import React from 'react';
import { StyleSheet, Dimensions, View } from 'react-native';
import { Card, Text, Badge } from 'react-native-paper';
import { getImageUrl } from '../services/tmdb';

const CARD_WIDTH = Dimensions.get('window').width / 2 - 24;

export default function MovieCard({ movie, onPress }) {
  const poster = getImageUrl(movie.poster_path);

  return (
    <Card style={styles.card} onPress={onPress}>
      {poster ? (
        <Card.Cover source={{ uri: poster }} style={styles.cover} />
      ) : (
        <View style={[styles.cover, styles.placeholder]}>
          <Text style={styles.placeholderText}>Sem imagem</Text>
        </View>
      )}
      <Card.Content style={styles.content}>
        <Text numberOfLines={2} variant="labelMedium" style={styles.title}>
          {movie.title}
        </Text>
      </Card.Content>
      <Badge style={styles.badge}>{movie.vote_average?.toFixed(1)}</Badge>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    margin: 8,
    overflow: 'hidden',
  },
  cover: {
    height: CARD_WIDTH * 1.5,
  },
  placeholder: {
    backgroundColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#888',
  },
  content: {
    paddingTop: 8,
    paddingBottom: 8,
  },
  title: {
    fontWeight: 'bold',
  },
  badge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#f5c518',
    color: '#000',
    fontWeight: 'bold',
    fontSize: 12,
  },
});
