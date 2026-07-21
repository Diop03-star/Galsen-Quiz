import { useEffect } from 'react'
import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { useAppStore } from '../src/stores/useAppStore'
import { initI18n, changeLanguage } from '../src/i18n'
import { initDatabase } from '../src/db/init'
import { seedIfNeeded } from '../src/data/seedLoader'

export default function RootLayout() {
  const { loaded, language, isOnboarded, setLoaded, setOnboarded } = useAppStore()

  useEffect(() => {
    async function init() {
      await initDatabase()
      await seedIfNeeded()
      setLoaded(true)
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

  if (!loaded) return null

  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="learn/[themeId]" />
        <Stack.Screen name="quiz/[themeId]" />
        <Stack.Screen name="results" />
      </Stack>
    </>
  )
}
