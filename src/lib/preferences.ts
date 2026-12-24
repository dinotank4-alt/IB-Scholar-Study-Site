export type ReadingDensity = 'standard' | 'spacious';

export interface StudyPreferences {
  readingDensity: ReadingDensity;
  showQuestionHints: boolean;
  keyboardNavigation: boolean;
  autoRevealWorkedSteps: boolean;
}

export const DEFAULT_STUDY_PREFERENCES: StudyPreferences = {
  readingDensity: 'standard',
  showQuestionHints: true,
  keyboardNavigation: true,
  autoRevealWorkedSteps: false,
};

const PREFERENCES_STORAGE_KEY = 'diploma-atlas-study-preferences-v1';

export function loadStudyPreferences(): StudyPreferences {
  try {
    const raw = window.localStorage.getItem(PREFERENCES_STORAGE_KEY);
    if (!raw) return DEFAULT_STUDY_PREFERENCES;
    const parsed = JSON.parse(raw) as Partial<StudyPreferences>;
    return {
      readingDensity: parsed.readingDensity === 'spacious' ? 'spacious' : 'standard',
      showQuestionHints:
        typeof parsed.showQuestionHints === 'boolean'
          ? parsed.showQuestionHints
          : DEFAULT_STUDY_PREFERENCES.showQuestionHints,
      keyboardNavigation:
        typeof parsed.keyboardNavigation === 'boolean'
          ? parsed.keyboardNavigation
          : DEFAULT_STUDY_PREFERENCES.keyboardNavigation,
      autoRevealWorkedSteps:
        typeof parsed.autoRevealWorkedSteps === 'boolean'
          ? parsed.autoRevealWorkedSteps
          : DEFAULT_STUDY_PREFERENCES.autoRevealWorkedSteps,
    };
  } catch {
    return DEFAULT_STUDY_PREFERENCES;
  }
}

export function saveStudyPreferences(prefs: StudyPreferences): void {
  try {
    window.localStorage.setItem(PREFERENCES_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore localStorage quota failures
  }
}
