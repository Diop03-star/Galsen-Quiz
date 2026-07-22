import { useEffect, useState } from 'react'
import { View, FlatList, Text, StyleSheet, ActivityIndicator } from 'react-native'
import { router } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { useAppStore } from '../../src/stores/useAppStore'
import { getCachedThemes } from '../../src/db/init'
import { Theme } from '../../src/supabase/types'
import ThemeCard from '../../src/components/ThemeCard'
import { SupportedLang } from '../../src/i18n'

export default function HomeScreen() {
  const { t } = useTranslation()
  const language = useAppStore((s) => s.language)
  const [themes, setThemes] = useState<Theme[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function load() {
      try {
        const cached = await getCachedThemes()
        setThemes(cached)
      } catch {
        setError(t('common.error'))
      }
      setLoading(false)
    }
    load()
  }, [])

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
      <Text style={styles.header}>{t('home.title')}</Text>
      <FlatList
        data={themes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ThemeCard
            theme={item}
            lang={language}
            onLearn={() => router.push(`/learn/${item.id}`)}
            onPlay={() => router.push(`/quiz/${item.id}`)}
          />
        )}
        contentContainerStyle={styles.list}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f5f5f5' },
  errorText: { fontSize: 16, color: '#dc3545', textAlign: 'center', marginHorizontal: 24 },
  header: { fontSize: 28, fontWeight: '800', color: '#1a1a2e', padding: 16, paddingTop: 60 },
  list: { paddingBottom: 20 },
})
