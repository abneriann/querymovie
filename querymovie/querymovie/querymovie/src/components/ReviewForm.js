import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { TextInput, Button, Text, Snackbar } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useReviews } from '../context/ReviewContext';

const MIN_CHARS = 20;

export default function ReviewForm({ movieId, movieTitle, posterPath }) {
  const { addReview, getReviewForMovie, removeReview } = useReviews();
  const existing = getReviewForMovie(movieId);

  const [rating, setRating] = useState(existing?.rating || 0);
  const [text, setText] = useState(existing?.text || '');
  const [snackVisible, setSnackVisible] = useState(false);
  const [submitted, setSubmitted] = useState(!!existing);

  async function handleSubmit() {
    await addReview({ movieId, movieTitle, posterPath, rating, text });
    setSnackVisible(true);
    setSubmitted(true);
  }

  async function handleDelete() {
    await removeReview(movieId);
    setRating(0);
    setText('');
    setSubmitted(false);
  }

  const canSubmit = text.length >= MIN_CHARS && rating > 0;

  return (
    <View style={styles.container}>
      <Text variant="titleMedium" style={styles.sectionTitle}>
        {submitted ? 'Sua Avaliação' : 'Avaliar Filme'}
      </Text>

      {/* Stars */}
      <View style={styles.stars}>
        {[...Array(10)].map((_, i) => (
          <MaterialCommunityIcons
            key={i}
            name={i < rating ? 'star' : 'star-outline'}
            size={28}
            color="#f5c518"
            onPress={submitted ? undefined : () => setRating(i + 1)}
            style={styles.star}
          />
        ))}
      </View>
      <Text style={styles.ratingText}>
        {rating > 0 ? `${rating}/10` : 'Toque nas estrelas para avaliar'}
      </Text>

      {/* Text input */}
      <TextInput
        mode="outlined"
        label="Descreva o filme brevemente"
        value={text}
        onChangeText={setText}
        multiline
        numberOfLines={3}
        disabled={submitted}
        style={styles.input}
      />
      <Text style={[styles.counter, text.length >= MIN_CHARS && styles.counterOk]}>
        {text.length}/{MIN_CHARS} caracteres mínimos
      </Text>

      {submitted ? (
        <Button mode="outlined" onPress={handleDelete} textColor="#d32f2f" style={styles.btn}>
          Remover Avaliação
        </Button>
      ) : (
        <Button mode="contained" onPress={handleSubmit} disabled={!canSubmit} style={styles.btn}>
          Enviar Avaliação
        </Button>
      )}

      <Snackbar visible={snackVisible} onDismiss={() => setSnackVisible(false)} duration={2000}>
        Avaliação salva com sucesso!
      </Snackbar>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 12,
  },
  stars: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  star: {
    marginHorizontal: 2,
  },
  ratingText: {
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 12,
    color: '#666',
  },
  input: {
    marginBottom: 4,
  },
  counter: {
    fontSize: 12,
    color: '#999',
    marginBottom: 12,
  },
  counterOk: {
    color: '#4caf50',
  },
  btn: {
    marginTop: 4,
  },
});
