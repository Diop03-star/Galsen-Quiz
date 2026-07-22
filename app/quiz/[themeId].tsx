import { useEffect, useState, useCallback } from 'react'
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native'
import { router, useLocalSearchParams } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { useAppStore } from '../../src/stores/useAppStore'
import { useQuizStore } from '../../src/stores/useQuizStore'
import { getCachedQuestions } from '../../src/db/init'
import { Question } from '../../src/supabase/types'
import { SupportedLang } from '../../src/i18n'
import QuizQuestion from '../../src/components/QuizQuestion'

export default function QuizScreen() {
  const { themeId, review } = useLocalSearchParams<{ themeId: string; review?: string }>()
  const { t } = useTranslation()
  const language = useAppStore((s) => s.language)
  const { questions, currentIndex, answers, started, startQuiz, answerQuestion, nextQuestion } = useQuizStore()
  const [loading, setLoading] = useState(true)
  const [answered, setAnswered] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function load() {
      if (review === 'true' && started && questions.length > 0) {
        setLoading(false)
        return
      }
      if (!started || questions.length === 0) {
        try {
          const cached = await getCachedQuestions(themeId!)
          startQuiz(cached)
        } catch {
          setError(t('common.error'))
        }
      }
      setLoading(false)
    }
    load()
  }, [themeId])

  const handleAnswer = useCallback((choiceId: string) => {
    if (!answered) {
      answerQuestion(choiceId)
      setAnswered(true)
    }
  }, [answered, answerQuestion])

  const handleNext = useCallback(() => {
    if (currentIndex < questions.length - 1) {
      nextQuestion()
      setAnswered(false)
    } else {
      router.push({
        pathname: '/results',
        params: { themeId }
      })
    }
  }, [currentIndex, questions.length, nextQuestion, themeId])

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    )
  }

  if (loading || !started) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#006241" />
      </View>
    )
  }

  const currentQuestion = questions[currentIndex]
  const currentAnswer = answers[currentIndex]

  return (
    <View style={styles.container}>
      <QuizQuestion
        question={currentQuestion}
        lang={language}
        current={currentIndex + 1}
        total={questions.length}
        onAnswer={handleAnswer}
        disabled={answered}
      />
      {answered && currentAnswer && (
        <View style={[styles.feedback, currentAnswer.correct ? styles.correctBg : styles.incorrectBg]}>
          <Text style={styles.feedbackTitle}>
            {currentAnswer.correct ? t('quiz.correct') : t('quiz.incorrect')}
          </Text>
          <Text style={styles.explanation}>
            {localizedExplanation(currentQuestion, language)}
          </Text>
        </View>
      )}
      {answered && (
        <TouchableOpacity style={styles.nextBtn} onPress={handleNext}>
          <Text style={styles.nextText}>
            {currentIndex < questions.length - 1 ? t('quiz.next') : t('quiz.finish')}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  )
}

function localizedExplanation(q: Question, lang: SupportedLang): string {
  if (lang === 'fr') return q.explanation_fr
  if (lang === 'en') return q.explanation_en
  return q.explanation_wo
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  errorText: { fontSize: 16, color: '#dc3545', textAlign: 'center', marginHorizontal: 24 },
  feedback: { marginHorizontal: 24, padding: 16, borderRadius: 12, marginTop: 16 },
  correctBg: { backgroundColor: '#d4edda' },
  incorrectBg: { backgroundColor: '#f8d7da' },
  feedbackTitle: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
  explanation: { fontSize: 14, lineHeight: 20, color: '#333' },
  nextBtn: {
    backgroundColor: '#006241',
    marginHorizontal: 24,
    marginTop: 16,
    marginBottom: 40,
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  nextText: { color: '#fff', fontSize: 18, fontWeight: '700' },
})
