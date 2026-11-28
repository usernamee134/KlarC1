/** Study interests and degree level asked in onboarding (TU Wien goal). */
export const studyTracks = ['Математика + кибербезопасность', 'Математика · криптография', 'Информатика · кибербезопасность'] as const;
export const defaultStudyTrack = studyTracks[0];
export const studyStages = [
  { value: 'both', label: 'Бакалавриат и магистратура — сравниваю' },
  { value: 'bachelor', label: 'Бакалавриат' },
  { value: 'master', label: 'Магистратура' },
] as const;
export type StudyStage = typeof studyStages[number]['value'];
export function normalizeStudyStage(value: unknown): StudyStage { return value === 'bachelor' || value === 'master' ? value : 'both'; }
