export const CREATE_TABLES = `
  CREATE TABLE IF NOT EXISTS themes (
    id TEXT PRIMARY KEY,
    name_fr TEXT NOT NULL,
    name_en TEXT NOT NULL,
    name_wo TEXT NOT NULL,
    icon TEXT NOT NULL DEFAULT 'book',
    description_fr TEXT NOT NULL DEFAULT '',
    description_en TEXT NOT NULL DEFAULT '',
    description_wo TEXT NOT NULL DEFAULT '',
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS questions (
    id TEXT PRIMARY KEY,
    theme_id TEXT NOT NULL REFERENCES themes(id),
    type TEXT NOT NULL CHECK (type IN ('qcm', 'vrai_faux', 'image')),
    question_fr TEXT NOT NULL,
    question_en TEXT NOT NULL,
    question_wo TEXT NOT NULL,
    choices_fr TEXT NOT NULL DEFAULT '[]',
    choices_en TEXT NOT NULL DEFAULT '[]',
    choices_wo TEXT NOT NULL DEFAULT '[]',
    correct_id TEXT NOT NULL,
    explanation_fr TEXT NOT NULL DEFAULT '',
    explanation_en TEXT NOT NULL DEFAULT '',
    explanation_wo TEXT NOT NULL DEFAULT '',
    image_url TEXT,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS learning_cards (
    id TEXT PRIMARY KEY,
    theme_id TEXT NOT NULL REFERENCES themes(id),
    title_fr TEXT NOT NULL,
    title_en TEXT NOT NULL,
    title_wo TEXT NOT NULL,
    content_fr TEXT NOT NULL,
    content_en TEXT NOT NULL,
    content_wo TEXT NOT NULL,
    image_url TEXT,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS quiz_progress (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    question_id TEXT NOT NULL REFERENCES questions(id),
    answered_correctly INTEGER NOT NULL,
    attempts INTEGER NOT NULL DEFAULT 1,
    last_attempt_at TEXT NOT NULL,
    created_at TEXT NOT NULL,
    UNIQUE(user_id, question_id)
  );

  CREATE INDEX IF NOT EXISTS idx_sqlite_questions_theme ON questions(theme_id);
  CREATE INDEX IF NOT EXISTS idx_sqlite_learning_cards_theme ON learning_cards(theme_id);
  CREATE INDEX IF NOT EXISTS idx_sqlite_progress_user ON quiz_progress(user_id);
`
