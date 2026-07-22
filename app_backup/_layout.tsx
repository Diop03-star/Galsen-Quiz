import { useEffect, useState } from 'react'
import { View, Text, ScrollView } from 'react-native'
import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { useAppStore } from '../src/stores/useAppStore'
import { initI18n, changeLanguage } from '../src/i18n'
import { initDatabase } from '../src/db/init'
import { seedIfNeeded } from '../src/data/seedLoader'
import ErrorBoundary from './error-boundary'

export default function RootLayout() {
  const { loaded, language, isOnboarded, setLoaded, setOnboarded } = useAppStore()
  const [initError, setInitError] = useState<string | null>(null)

  useEffect(() => {
    async function init() {
      try {
        await initDatabase()
        await seedIfNeeded()
        setLoaded(true)
      } catch (e: any) {
        setInitError(e?.message || String(e))
      }
    }
    init()
  }, [])

  useEffect(() => {
    if (isOnboarded) {
      initI18n(language)
    } else {
      initI18n('fr')
    }
  }, [isOnboarded])

  useEffect(() => {
    if (loaded && isOnboarded) {
      changeLanguage(language)
    }
  }, [language])

  if (initError) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff', padding: 24 }}>
        <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#dc3545', marginBottom: 12 }}>Erreur d'initialisation</Text>
        <ScrollView>
          <Text style={{ fontSize: 14, color: '#333', fontFamily: 'monospace' }}>{initError}</Text>
        </ScrollView>
      </View>
    )
  }

  if (!loaded) return null

  return (
    <ErrorBoundary>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="learn/[themeId]" />
        <Stack.Screen name="quiz/[themeId]" />
        <Stack.Screen name="results" />
      </Stack>
    </ErrorBoundary>
  )
}
