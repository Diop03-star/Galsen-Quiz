import { getCachedProgress, saveProgress } from './init'
import { syncProgress as apiSyncProgress, fetchProgress as apiFetchProgress } from '../supabase/api'

export async function syncToSupabase(userId: string): Promise<void> {
  const localProgress = await getCachedProgress(userId)
  if (localProgress.length > 0) {
    await apiSyncProgress(userId, localProgress.map((p) => ({
      user_id: userId,
      question_id: p.question_id,
      answered_correctly: p.answered_correctly,
      attempts: p.attempts,
    })))
  }
}

export async function syncFromSupabase(userId: string): Promise<void> {
  const remoteProgress = await apiFetchProgress(userId)
  if (remoteProgress.length > 0) {
    await saveProgress(remoteProgress)
  }
}
