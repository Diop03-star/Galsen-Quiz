import { useState } from 'react'
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native'
import { Question, Choice } from '../supabase/types'
import { SupportedLang } from '../i18n'

type Props = {
  question: Question
  lang: SupportedLang
  current: number
  total: number
  onAnswer: (choiceId: string) => void
  disabled: boolean
}

function localizedQuestion(q: Question, lang: SupportedLang): string {
  if (lang === 'fr') return q.question_fr
  if (lang === 'en') return q.question_en
  return q.question_wo
}

function localizedChoices(q: Question, lang: SupportedLang): Choice[] {
  if (lang === 'fr') return q.choices_fr
  if (lang === 'en') return q.choices_en
  return q.choices_wo
}

export default function QuizQuestion({ question, lang, current, total, onAnswer, disabled }: Props) {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const choices = localizedChoices(question, lang)

  const handlePress = (id: string) => {
    if (disabled) return
    setSelectedId(id)
    onAnswer(id)
  }

  return (
    <View style={styles.container}>
      <Text style={styles.progress}>Question {current}/{total}</Text>
      {question.type === 'image' && question.image_url && (
        <Image source={{ uri: question.image_url }} style={styles.image} />
      )}
      <Text style={styles.question}>{localizedQuestion(question, lang)}</Text>
      <View style={styles.choices}>
        {choices.map((choice) => {
          let bgColor = '#f8f8f8'
          let borderColor = '#e0e0e0'
          if (disabled && choice.id === question.correct_id) {
            bgColor = '#d4edda'
            borderColor = '#28a745'
          } else if (disabled && choice.id === selectedId && selectedId !== question.correct_id) {
            bgColor = '#f8d7da'
            borderColor = '#dc3545'
          } else if (choice.id === selectedId && !disabled) {
            bgColor = '#e8f0fe'
            borderColor = '#006241'
          }
          return (
            <TouchableOpacity
              key={choice.id}
              style={[styles.choice, { backgroundColor: bgColor, borderColor }]}
              onPress={() => handlePress(choice.id)}
              disabled={disabled}
            >
              <Text style={styles.choiceText}>{choice.text}</Text>
            </TouchableOpacity>
          )
        })}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  progress: { fontSize: 14, color: '#006241', fontWeight: '600', marginBottom: 16 },
  image: { width: '100%', height: 200, borderRadius: 12, marginBottom: 16 },
  question: { fontSize: 20, fontWeight: '700', color: '#1a1a2e', marginBottom: 24, lineHeight: 28 },
  choices: { gap: 12 },
  choice: {
    padding: 18,
    borderRadius: 12,
    borderWidth: 2,
  },
  choiceText: { fontSize: 16, color: '#333', lineHeight: 22 },
})
