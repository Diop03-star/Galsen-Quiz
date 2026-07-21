import { useEffect } from 'react'
import { View, ActivityIndicator } from 'react-native'
import { router } from 'expo-router'
import { useAppStore } from '../src/stores/useAppStore'

export default function Index() {
  const { isOnboarded, loaded } = useAppStore()

  useEffect(() => {
    if (loaded) {
      if (isOnboarded) {
        router.replace('/(tabs)')
      } else {
        router.replace('/onboarding')
      }
    }
  }, [loaded, isOnboarded])

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator size="large" />
    </View>
  )
}
