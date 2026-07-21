import { useEffect, useState } from 'react'
import { View, Text, FlatList, Dimensions, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native'
import { router, useLocalSearchParams } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { useAppStore } from '../../src/stores/useAppStore'
import { getCachedLearningCards } from '../../src/db/init'
import { LearningCard } from '../../src/supabase/types'
import LearningCardView from '../../src/components/LearningCardView'

const { width } = Dimensions.get('window')

export default function LearnScreen() {
  const { themeId } = useLocalSearchParams<{ themeId: string }>()
  const { t } = useTranslation()
  const language = useAppStore((s) => s.language)
  const [cards, setCards] = useState<LearningCard[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function load() {
      try {
        const cached = await getCachedLearningCards(themeId)
        setCards(cached)
      } catch {
        setError(t('common.error'))
      }
      setLoading(false)
    }
    load()
  }, [themeId])

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    )
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#006241" />
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{t('learning.title')}</Text>
      <FlatList
        data={cards}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => {
          const idx = Math.round(e.nativeEvent.contentOffset.x / width)
          setCurrentIndex(idx)
        }}
        renderItem={({ item, index }) => (
          <LearningCardView card={item} lang={language} current={index + 1} total={cards.length} />
        )}
      />
      <TouchableOpacity
        style={styles.readyBtn}
        onPress={() => router.push(`/quiz/${themeId}`)}
      >
        <Text style={styles.readyText}>{t('learning.ready')}</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f5f5f5' },
  errorText: { fontSize: 16, color: '#dc3545', textAlign: 'center', marginHorizontal: 24 },
  header: { fontSize: 28, fontWeight: '800', color: '#1a1a2e', padding: 16, paddingTop: 60 },
  readyBtn: {
    backgroundColor: '#006241',
    margin: 24,
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  readyText: { color: '#fff', fontSize: 18, fontWeight: '700' },
})
