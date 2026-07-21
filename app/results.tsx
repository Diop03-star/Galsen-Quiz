import { View, Text, StyleSheet } from 'react-native'
import { router, useLocalSearchParams } from 'expo-router'
import { useQuizStore, getScore, getWrongAnswers } from '../src/stores/useQuizStore'
import { useProgressStore } from '../src/stores/useProgressStore'
import { useAppStore } from '../src/stores/useAppStore'
import { getCachedThemes } from '../src/db/init'
import { syncToSupabase } from '../src/db/sync'
import { useEffect, useState } from 'react'
import ResultsView from '../src/components/ResultsView'

export default function ResultsScreen() {
  const { themeId } = useLocalSearchParams<{ themeId: string }>()
  const { questions, answers, resetQuiz } = useQuizStore()
  const { addSession } = useProgressStore()
  const language = useAppStore((s) => s.language)
  const [themeName, setThemeName] = useState('')
  const [error, setError] = useState<string | null>(null)
  const { correct, total } = getScore(answers)

  useEffect(() => {
    async function loadAndSave() {
      try {
        let name = themeName
        if (!name && themeId) {
          const themes = await getCachedThemes()
          const theme = themes.find((t) => t.id === themeId)
          if (theme) {
            name = language === 'fr' ? theme.name_fr : language === 'en' ? theme.name_en : theme.name_wo
            setThemeName(name)
          }
        }
        if (answers.length > 0) {
          addSession({ themeId: themeId || '', themeName: name, correct, total, date: new Date().toISOString() })
          syncToSupabase('local-user').catch(() => {})
        }
      } catch {
        setError('Une erreur est survenue')
      }
    }
    loadAndSave()
  }, [])

  const handleReview = () => {
    const wrong = getWrongAnswers(answers, questions)
    if (wrong.length > 0) {
      const store = useQuizStore.getState()
      store.startQuiz(wrong)
      router.push(`/quiz/${themeId}?review=true`)
    }
  }

  const handleRetry = () => {
    resetQuiz()
    router.push(`/quiz/${themeId}`)
  }

  const handleHome = () => {
    resetQuiz()
    router.replace('/(tabs)')
  }

  if (error) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ fontSize: 16, color: '#dc3545', textAlign: 'center', marginHorizontal: 24 }}>{error}</Text>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <ResultsView
        correct={correct}
        total={total}
        onReview={handleReview}
        onRetry={handleRetry}
        onHome={handleHome}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
})
