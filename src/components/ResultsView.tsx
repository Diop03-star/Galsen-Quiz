import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'

type Props = {
  correct: number
  total: number
  onReview: () => void
  onRetry: () => void
  onHome: () => void
}

export default function ResultsView({ correct, total, onReview, onRetry, onHome }: Props) {
  const percentage = total > 0 ? Math.round((correct / total) * 100) : 0
  let emoji = '😞'
  if (percentage >= 80) emoji = '🏆'
  else if (percentage >= 60) emoji = '👍'
  else if (percentage >= 40) emoji = '📚'

  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>{emoji}</Text>
      <Text style={styles.score}>{correct}/{total}</Text>
      <Text style={styles.percentage}>{percentage}%</Text>
      <Text style={styles.caption}>
        {percentage >= 80 ? 'Excellent !' : percentage >= 60 ? 'Pas mal !' : 'Continue à apprendre !'}
      </Text>

      <TouchableOpacity style={styles.reviewBtn} onPress={onReview}>
        <Text style={styles.reviewText}>Revoir les erreurs</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.retryBtn} onPress={onRetry}>
        <Text style={styles.retryText}>Rejouer</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.homeBtn} onPress={onHome}>
        <Text style={styles.homeText}>Accueil</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  emoji: { fontSize: 64, marginBottom: 16 },
  score: { fontSize: 48, fontWeight: '800', color: '#1a1a2e' },
  percentage: { fontSize: 24, fontWeight: '600', color: '#006241', marginTop: 4 },
  caption: { fontSize: 18, color: '#666', marginTop: 12, marginBottom: 40 },
  reviewBtn: {
    backgroundColor: '#f0faf5',
    padding: 16,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#006241',
    marginBottom: 12,
  },
  reviewText: { color: '#006241', fontSize: 16, fontWeight: '600' },
  retryBtn: {
    backgroundColor: '#006241',
    padding: 16,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    marginBottom: 12,
  },
  retryText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  homeBtn: { padding: 16 },
  homeText: { color: '#666', fontSize: 16 },
})
