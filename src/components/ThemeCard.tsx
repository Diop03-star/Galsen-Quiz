import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { useTranslation } from 'react-i18next'
import { Theme } from '../supabase/types'
import { SupportedLang } from '../i18n'

type Props = {
  theme: Theme
  lang: SupportedLang
  onLearn: () => void
  onPlay: () => void
}

function localizedName(theme: Theme, lang: SupportedLang): string {
  if (lang === 'fr') return theme.name_fr
  if (lang === 'en') return theme.name_en
  return theme.name_wo
}

function localizedDesc(theme: Theme, lang: SupportedLang): string {
  if (lang === 'fr') return theme.description_fr
  if (lang === 'en') return theme.description_en
  return theme.description_wo
}

export default function ThemeCard({ theme, lang, onLearn, onPlay }: Props) {
  const { t } = useTranslation()
  return (
    <View style={styles.card}>
      <Text style={styles.icon}>{theme.icon}</Text>
      <Text style={styles.title}>{localizedName(theme, lang)}</Text>
      <Text style={styles.desc}>{localizedDesc(theme, lang)}</Text>
      <View style={styles.actions}>
        <TouchableOpacity style={styles.learnBtn} onPress={onLearn}>
          <Text style={styles.learnBtnText}>{t('home.apprendre')}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.playBtn} onPress={onPlay}>
          <Text style={styles.playBtnText}>{t('home.jouer')}</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  icon: { fontSize: 32, marginBottom: 8 },
  title: { fontSize: 20, fontWeight: '700', color: '#1a1a2e', marginBottom: 4 },
  desc: { fontSize: 14, color: '#666', marginBottom: 16, lineHeight: 20 },
  actions: { flexDirection: 'row', gap: 12 },
  learnBtn: {
    flex: 1,
    backgroundColor: '#f0faf5',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#006241',
  },
  learnBtnText: { fontSize: 14, fontWeight: '600', color: '#006241' },
  playBtn: { flex: 1, backgroundColor: '#006241', padding: 12, borderRadius: 8, alignItems: 'center' },
  playBtnText: { fontSize: 14, fontWeight: '600', color: '#fff' },
})
