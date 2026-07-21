import { useEffect, useState } from 'react'
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native'
import { useTranslation } from 'react-i18next'
import { useProgressStore } from '../../src/stores/useProgressStore'
import { getCachedThemes } from '../../src/db/init'
import { useAppStore } from '../../src/stores/useAppStore'
import { Theme } from '../../src/supabase/types'
import { SupportedLang } from '../../src/i18n'

function localizedName(theme: Theme, lang: SupportedLang): string {
  if (lang === 'fr') return theme.name_fr
  if (lang === 'en') return theme.name_en
  return theme.name_wo
}

export default function ProgressScreen() {
  const { t } = useTranslation()
  const language = useAppStore((s) => s.language)
  const { sessions, getStatsByTheme, getAllStats } = useProgressStore()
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

  const allStats = getAllStats()

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{t('progress.title')}</Text>
      {sessions.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.noData}>{t('progress.noData')}</Text>
        </View>
      ) : (
        <>
          <View style={styles.overview}>
            <Text style={styles.stat}>{t('progress.completed')}: {allStats.sessions}</Text>
            <Text style={styles.stat}>{t('progress.rate')}: {allStats.total > 0 ? Math.round((allStats.correct / allStats.total) * 100) : 0}%</Text>
          </View>
          <FlatList
            data={themes}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => {
              const stats = getStatsByTheme(item.id)
              if (stats.sessions === 0) return null
              return (
                <View style={styles.themeRow}>
                  <Text style={styles.themeName}>{localizedName(item, language)}</Text>
                  <Text style={styles.themeStats}>{stats.correct}/{stats.total} ({stats.sessions} sessions)</Text>
                </View>
              )
            }}
          />
        </>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  errorText: { fontSize: 16, color: '#dc3545', textAlign: 'center', marginHorizontal: 24 },
  header: { fontSize: 28, fontWeight: '800', color: '#1a1a2e', padding: 16, paddingTop: 60 },
  overview: { backgroundColor: '#fff', margin: 16, padding: 16, borderRadius: 12, marginBottom: 16, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  stat: { fontSize: 16, color: '#333', marginBottom: 4 },
  noData: { fontSize: 16, color: '#999' },
  themeRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff', padding: 16, marginHorizontal: 16, marginVertical: 4, borderRadius: 12 },
  themeName: { fontSize: 16, fontWeight: '600', color: '#333' },
  themeStats: { fontSize: 14, color: '#006241' },
})
