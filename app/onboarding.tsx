import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { router } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { useAppStore } from '../src/stores/useAppStore'
import { SupportedLang, changeLanguage, initI18n } from '../src/i18n'
import LanguagePicker from '../src/components/LanguagePicker'

export default function OnboardingScreen() {
  const { t } = useTranslation()
  const setLanguage = useAppStore((s) => s.setLanguage)
  const setOnboarded = useAppStore((s) => s.setOnboarded)
  const [selectedLang, setSelectedLang] = useState<SupportedLang>('fr')

  const handleContinue = () => {
    initI18n(selectedLang)
    changeLanguage(selectedLang)
    setOnboarded(true)
    setLanguage(selectedLang)
    router.replace('/(tabs)')
  }

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>{t('onboarding.title')}</Text>
        <Text style={styles.subtitle}>{t('onboarding.subtitle')}</Text>
        <Text style={styles.prompt}>{t('onboarding.selectLang')}</Text>
        <LanguagePicker selected={selectedLang} onSelect={setSelectedLang} />
      </View>
      <TouchableOpacity style={styles.continueBtn} onPress={handleContinue}>
        <Text style={styles.continueText}>Continuer</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', justifyContent: 'center', padding: 24 },
  content: { flex: 1, justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: '800', textAlign: 'center', color: '#1a1a2e', marginBottom: 12 },
  subtitle: { fontSize: 16, textAlign: 'center', color: '#666', marginBottom: 40, lineHeight: 22 },
  prompt: { fontSize: 18, fontWeight: '600', textAlign: 'center', color: '#333', marginBottom: 20 },
  continueBtn: {
    backgroundColor: '#006241',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  continueText: { color: '#fff', fontSize: 18, fontWeight: '700' },
})
