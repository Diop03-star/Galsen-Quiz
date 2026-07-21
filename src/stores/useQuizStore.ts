import { create } from 'zustand'
import { Question } from '../supabase/types'
import { shuffleArray } from '../utils/shuffle'

type AnswerRecord = {
  questionId: string
  selectedId: string
  correct: boolean
}

type QuizState = {
  questions: Question[]
  currentIndex: number
  answers: AnswerRecord[]
  started: boolean
  finished: boolean
  startQuiz: (questions: Question[]) => void
  answerQuestion: (selectedId: string) => void
  nextQuestion: () => void
  resetQuiz: () => void
}

export const useQuizStore = create<QuizState>((set, get) => ({
  questions: [],
  currentIndex: 0,
  answers: [],
  started: false,
  finished: false,

  startQuiz: (questions) => {
    const shuffled = shuffleArray(questions)
    set({
      questions: shuffled,
      currentIndex: 0,
      answers: [],
      started: true,
      finished: false,
    })
  },

  answerQuestion: (selectedId) => {
    const { questions, currentIndex, answers } = get()
    const question = questions[currentIndex]
    const correct = selectedId === question.correct_id
    const newAnswer: AnswerRecord = {
      questionId: question.id,
      selectedId,
      correct,
    }
    set({ answers: [...answers, newAnswer] })
  },

  nextQuestion: () => {
    const { currentIndex, questions } = get()
    if (currentIndex < questions.length - 1) {
      set({ currentIndex: currentIndex + 1 })
    } else {
      set({ finished: true })
    }
  },

  resetQuiz: () => {
    set({
      questions: [],
      currentIndex: 0,
      answers: [],
      started: false,
      finished: false,
    })
  },
}))

export function getScore(answers: AnswerRecord[]): { correct: number; total: number } {
  const correct = answers.filter((a) => a.correct).length
  return { correct, total: answers.length }
}

export function getWrongAnswers(answers: AnswerRecord[], questions: Question[]): Question[] {
  const wrongIds = answers.filter((a) => !a.correct).map((a) => a.questionId)
  return questions.filter((q) => wrongIds.includes(q.id))
}
