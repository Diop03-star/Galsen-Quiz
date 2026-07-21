import { View, Text, TouchableOpacity, Alert, StyleSheet } from 'react-native'
import { useTranslation } from 'react-i18next'
import { useAppStore } from '../../src/stores/useAppStore'
import { useProgressStore } from '../../src/stores/useProgressStore'
import { SupportedLang, changeLanguage } from '../../src/i18n'

const languages: { value: SupportedLang; label: string }[] = [
  { value: 'fr', label: 'Français' },
  { value: 'en', label: 'English' },
  { value: 'wo', label: 'Wolof' },
]

export default function SettingsScreen() {
  const { t } = useTranslation()
  const { language, setLanguage } = useAppStore()
  const { resetProgress } = useProgressStore()

  const handleLangChange = (lang: SupportedLang) => {
    setLanguage(lang)
    changeLanguage(lang)
  }

  const handleReset = () => {
    Alert.alert(t('settings.reset'), t('settings.resetConfirm'), [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Confirmer', style: 'destructive', onPress: () => resetProgress() },
    ])
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{t('settings.title')}</Text>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('settings.language')}</Text>
        {languages.map((lang) => (
          <TouchableOpacity
            key={lang.value}
            style={[styles.langBtn, language === lang.value && styles.langSelected]}
            onPress={() => handleLangChange(lang.value)}
          >
            <Text style={[styles.langText, language === lang.value && styles.langTextSelected]}>
              {lang.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity style={styles.resetBtn} onPress={handleReset}>
        <Text style={styles.resetText}>{t('settings.reset')}</Text>
      </TouchableOpacity>
      <View style={styles.about}>
        <Text style={styles.aboutText}>{t('settings.about')}</Text>
        <Text style={styles.version}>{t('settings.version')}</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { fontSize: 28, fontWeight: '800', color: '#1a1a2e', padding: 16, paddingTop: 60 },
  section: { backgroundColor: '#fff', margin: 16, padding: 16, borderRadius: 12 },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: '#333', marginBottom: 12 },
  langBtn: { padding: 14, borderRadius: 8, marginBottom: 8, backgroundColor: '#f8f8f8' },
  langSelected: { backgroundColor: '#f0faf5' },
  langText: { fontSize: 16, color: '#333' },
  langTextSelected: { color: '#006241', fontWeight: '600' },
  resetBtn: { backgroundColor: '#fff', marginHorizontal: 16, padding: 16, borderRadius: 12, alignItems: 'center' },
  resetText: { color: '#dc3545', fontSize: 16, fontWeight: '600' },
  about: { alignItems: 'center', marginTop: 40 },
  aboutText: { fontSize: 14, color: '#999' },
  version: { fontSize: 12, color: '#bbb', marginTop: 4 },
})
