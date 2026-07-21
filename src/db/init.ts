import * as SQLite from 'expo-sqlite'
import { CREATE_TABLES } from './schema'
import { Theme, Question, LearningCard, QuizProgress } from '../supabase/types'

let db: SQLite.SQLiteDatabase | null = null

export async function initDatabase(): Promise<void> {
  db = await SQLite.openDatabaseAsync('senegal-quiz.db')
  await db.execAsync(CREATE_TABLES)
}

export function getDb(): SQLite.SQLiteDatabase {
  if (!db) throw new Error('Database not initialized. Call initDatabase() first.')
  return db
}

export async function saveThemes(themes: Theme[]): Promise<void> {
  const database = getDb()
  for (const t of themes) {
    await database.runAsync(
      `INSERT OR REPLACE INTO themes (id, name_fr, name_en, name_wo, icon, description_fr, description_en, description_wo, sort_order, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [t.id, t.name_fr, t.name_en, t.name_wo, t.icon, t.description_fr, t.description_en, t.description_wo, t.sort_order, t.created_at]
    )
  }
}

export async function getCachedThemes(): Promise<Theme[]> {
  const database = getDb()
  const rows = await database.getAllAsync<any>('SELECT * FROM themes ORDER BY sort_order')
  return rows
}

export async function saveQuestions(questions: Question[]): Promise<void> {
  const database = getDb()
  for (const q of questions) {
    await database.runAsync(
      `INSERT OR REPLACE INTO questions (id, theme_id, type, question_fr, question_en, question_wo, choices_fr, choices_en, choices_wo, correct_id, explanation_fr, explanation_en, explanation_wo, image_url, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [q.id, q.theme_id, q.type, q.question_fr, q.question_en, q.question_wo,
       JSON.stringify(q.choices_fr), JSON.stringify(q.choices_en), JSON.stringify(q.choices_wo),
       q.correct_id, q.explanation_fr, q.explanation_en, q.explanation_wo, q.image_url, q.created_at]
    )
  }
}

export async function getCachedQuestions(themeId: string): Promise<Question[]> {
  const database = getDb()
  const rows = await database.getAllAsync<any>(
    'SELECT * FROM questions WHERE theme_id = ?',
    [themeId]
  )
  return rows.map(parseQuestionRow)
}

function parseQuestionRow(row: any): Question {
  return {
    ...row,
    choices_fr: JSON.parse(row.choices_fr || '[]'),
    choices_en: JSON.parse(row.choices_en || '[]'),
    choices_wo: JSON.parse(row.choices_wo || '[]'),
  }
}

export async function saveLearningCards(cards: LearningCard[]): Promise<void> {
  const database = getDb()
  for (const c of cards) {
    await database.runAsync(
      `INSERT OR REPLACE INTO learning_cards (id, theme_id, title_fr, title_en, title_wo, content_fr, content_en, content_wo, image_url, sort_order, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [c.id, c.theme_id, c.title_fr, c.title_en, c.title_wo, c.content_fr, c.content_en, c.content_wo, c.image_url, c.sort_order, c.created_at]
    )
  }
}

export async function getCachedLearningCards(themeId: string): Promise<LearningCard[]> {
  const database = getDb()
  return await database.getAllAsync<LearningCard>(
    'SELECT * FROM learning_cards WHERE theme_id = ? ORDER BY sort_order',
    [themeId]
  )
}

export async function saveProgress(entries: QuizProgress[]): Promise<void> {
  const database = getDb()
  for (const e of entries) {
    await database.runAsync(
      `INSERT OR REPLACE INTO quiz_progress (id, user_id, question_id, answered_correctly, attempts, last_attempt_at, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [e.id, e.user_id, e.question_id, e.answered_correctly ? 1 : 0, e.attempts, e.last_attempt_at, e.created_at]
    )
  }
}

export async function getCachedProgress(userId: string): Promise<QuizProgress[]> {
  const database = getDb()
  const rows = await database.getAllAsync<any>(
    'SELECT * FROM quiz_progress WHERE user_id = ?',
    [userId]
  )
  return rows.map((r: any) => ({ ...r, answered_correctly: Boolean(r.answered_correctly) }))
}

export async function dataExists(): Promise<boolean> {
  const database = getDb()
  const row = await database.getFirstAsync<{ count: number }>('SELECT COUNT(*) as count FROM themes')
  return (row?.count ?? 0) > 0
}
