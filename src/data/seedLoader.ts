import { dataExists, saveThemes, saveLearningCards, saveQuestions } from '../db/init'
import { THEMES, LEARNING_CARDS, QUESTIONS } from './seed'

export async function seedIfNeeded(): Promise<void> {
  const hasData = await dataExists()
  if (!hasData) {
    await saveThemes(THEMES)
    await saveLearningCards(LEARNING_CARDS)
    await saveQuestions(QUESTIONS)
  }
}
