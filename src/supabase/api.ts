import { supabase } from './client'
import { Theme, Question, LearningCard, QuizProgress } from './types'

export async function fetchThemes(): Promise<Theme[]> {
  const { data, error } = await supabase
    .from('themes')
    .select('*')
    .order('sort_order')
  if (error) throw error
  return data ?? []
}

export async function fetchQuestions(themeId: string): Promise<Question[]> {
  const { data, error } = await supabase
    .from('questions')
    .select('*')
    .eq('theme_id', themeId)
  if (error) throw error
  return data ?? []
}

export async function fetchLearningCards(themeId: string): Promise<LearningCard[]> {
  const { data, error } = await supabase
    .from('learning_cards')
    .select('*')
    .eq('theme_id', themeId)
    .order('sort_order')
  if (error) throw error
  return data ?? []
}

export async function syncProgress(
  userId: string,
  entries: Omit<QuizProgress, 'id' | 'created_at' | 'last_attempt_at'>[]
): Promise<void> {
  const { error } = await supabase.from('quiz_progress').upsert(entries, {
    onConflict: 'user_id,question_id'
  })
  if (error) throw error
}

export async function fetchProgress(userId: string): Promise<QuizProgress[]> {
  const { data, error } = await supabase
    .from('quiz_progress')
    .select('*')
    .eq('user_id', userId)
  if (error) throw error
  return data ?? []
}
