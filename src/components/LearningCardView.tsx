import { View, Text, Image, Dimensions, StyleSheet } from 'react-native'
import { LearningCard } from '../supabase/types'
import { SupportedLang } from '../i18n'

const { width } = Dimensions.get('window')

type Props = {
  card: LearningCard
  lang: SupportedLang
  current: number
  total: number
}

function localizedTitle(card: LearningCard, lang: SupportedLang): string {
  if (lang === 'fr') return card.title_fr
  if (lang === 'en') return card.title_en
  return card.title_wo
}

function localizedContent(card: LearningCard, lang: SupportedLang): string {
  if (lang === 'fr') return card.content_fr
  if (lang === 'en') return card.content_en
  return card.content_wo
}

export default function LearningCardView({ card, lang, current, total }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.counter}>{current}/{total}</Text>
      {card.image_url && (
        <Image source={{ uri: card.image_url }} style={styles.image} />
      )}
      <Text style={styles.title}>{localizedTitle(card, lang)}</Text>
      <Text style={styles.content}>{localizedContent(card, lang)}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    width: width - 48,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    marginHorizontal: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  counter: { fontSize: 14, color: '#006241', fontWeight: '600', marginBottom: 12 },
  image: { width: '100%', height: 200, borderRadius: 12, marginBottom: 16 },
  title: { fontSize: 22, fontWeight: '700', color: '#1a1a2e', marginBottom: 12 },
  content: { fontSize: 16, color: '#444', lineHeight: 24 },
})
