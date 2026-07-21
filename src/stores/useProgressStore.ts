import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import AsyncStorage from '@react-native-async-storage/async-storage'

const PROGRESS_KEY = 'senegal-quiz:progress'

type QuizSessionResult = {
  themeId: string
  themeName: string
  correct: number
  total: number
  date: string
}

type ProgressState = {
  sessions: QuizSessionResult[]
  addSession: (result: QuizSessionResult) => void
  resetProgress: () => void
  getStatsByTheme: (themeId: string) => { correct: number; total: number; sessions: number }
  getAllStats: () => { correct: number; total: number; sessions: number }
}

const storageAdapter = {
  getItem: async (name: string) => await AsyncStorage.getItem(name),
  setItem: async (name: string, value: string) => await AsyncStorage.setItem(name, value),
  removeItem: async (name: string) => await AsyncStorage.removeItem(name),
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      sessions: [],

      addSession: (result) => {
        const updated = [...get().sessions, result]
        set({ sessions: updated })
      },

      resetProgress: () => {
        set({ sessions: [] })
      },

      getStatsByTheme: (themeId) => {
        const { sessions } = get()
        const filtered = sessions.filter((s) => s.themeId === themeId)
        const correct = filtered.reduce((sum, s) => sum + s.correct, 0)
        const total = filtered.reduce((sum, s) => sum + s.total, 0)
        return { correct, total, sessions: filtered.length }
      },

      getAllStats: () => {
        const { sessions } = get()
        const correct = sessions.reduce((sum, s) => sum + s.correct, 0)
        const total = sessions.reduce((sum, s) => sum + s.total, 0)
        return { correct, total, sessions: sessions.length }
      },
    }),
    {
      name: PROGRESS_KEY,
      storage: createJSONStorage(() => storageAdapter),
    }
  )
)
