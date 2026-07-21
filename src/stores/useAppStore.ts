import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { SupportedLang } from '../i18n'

type AppState = {
  language: SupportedLang
  isOnboarded: boolean
  loaded: boolean
  setLanguage: (lang: SupportedLang) => void
  setOnboarded: (value: boolean) => void
  setLoaded: (value: boolean) => void
}

const storageAdapter = {
  getItem: async (name: string) => await AsyncStorage.getItem(name),
  setItem: async (name: string, value: string) => await AsyncStorage.setItem(name, value),
  removeItem: async (name: string) => await AsyncStorage.removeItem(name),
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      language: 'fr',
      isOnboarded: false,
      loaded: false,
      setLanguage: (lang) => set({ language: lang }),
      setOnboarded: (value) => set({ isOnboarded: value }),
      setLoaded: (value) => set({ loaded: value }),
    }),
    {
      name: 'senegal-quiz:app',
      storage: createJSONStorage(() => storageAdapter),
      partialize: (state) => ({ language: state.language, isOnboarded: state.isOnboarded }),
    }
  )
)
