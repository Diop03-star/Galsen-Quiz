export type Theme = {
  id: string
  name_fr: string
  name_en: string
  name_wo: string
  icon: string
  description_fr: string
  description_en: string
  description_wo: string
  sort_order: number
  created_at: string
}

export type QuestionType = 'qcm' | 'vrai_faux' | 'image'

export type Choice = {
  id: string
  text: string
}

export type Question = {
  id: string
  theme_id: string
  type: QuestionType
  question_fr: string
  question_en: string
  question_wo: string
  choices_fr: Choice[]
  choices_en: Choice[]
  choices_wo: Choice[]
  correct_id: string
  explanation_fr: string
  explanation_en: string
  explanation_wo: string
  image_url: string | null
  created_at: string
}

export type LearningCard = {
  id: string
  theme_id: string
  title_fr: string
  title_en: string
  title_wo: string
  content_fr: string
  content_en: string
  content_wo: string
  image_url: string | null
  sort_order: number
  created_at: string
}

export type Profile = {
  id: string
  preferred_lang: 'fr' | 'en' | 'wo'
  created_at: string
}

export type QuizProgress = {
  id: string
  user_id: string
  question_id: string
  answered_correctly: boolean
  attempts: number
  last_attempt_at: string
  created_at: string
}

export type Database = {
  public: {
    Tables: {
      themes: { Row: Theme; Insert: Omit<Theme, 'id' | 'created_at'>; Update: Partial<Omit<Theme, 'id'>>; Relationships: [] }
      questions: { Row: Question; Insert: Omit<Question, 'id' | 'created_at'>; Update: Partial<Omit<Question, 'id'>>; Relationships: [] }
      learning_cards: { Row: LearningCard; Insert: Omit<LearningCard, 'id' | 'created_at'>; Update: Partial<Omit<LearningCard, 'id'>>; Relationships: [] }
      profiles: { Row: Profile; Insert: Omit<Profile, 'created_at'>; Update: Partial<Omit<Profile, 'id'>>; Relationships: [] }
      quiz_progress: { Row: QuizProgress; Insert: Omit<QuizProgress, 'id' | 'created_at' | 'last_attempt_at'>; Update: Partial<Omit<QuizProgress, 'id'>>; Relationships: [] }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
  }
}
