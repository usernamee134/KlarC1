import type { Level } from './learning.ts';

/**
 * Writing assignments. Titles and prompts for the learner live in the dictionaries
 * (`t.homework.tasks[id]`); `brief` is the English task description for the AI reviewer.
 * `sphere` limits a task to one field; without it the task is shown in every field.
 * `words` are content word ids shown as word cards next to the task.
 */
export type Assignment = { id: string; level: Level; sphere?: 'pflege' | 'informatik'; brief: string; support: string; words: string[] };

export const assignments: Assignment[] = [
  { id: 'a1-introduction', level: 'A1', brief: 'Write 3–5 simple sentences: your name, where you are from, where you live, what your job is or which job you want, and why you learn German. Personal details may be invented.',
    support: 'Ich heiße … Ich komme aus … Ich wohne in … Ich arbeite als … Ich lerne Deutsch, denn …',
    words: ['all-a11-01-heissen', 'all-a11-01-kommen', 'all-a11-01-wohnen', 'inf-a11-01-arbeiten', 'all-a11-01-beruf', 'all-a11-01-lernen', 'all-a11-01-deutschkurs', 'all-a11-01-sprache'] },
  { id: 'a1-sick', level: 'A1', brief: 'Write a short message (2–4 sentences) to your boss: you are sick today, you cannot come to work, you go to the doctor.',
    support: 'Guten Morgen, Frau …! Ich bin leider krank. Ich habe Fieber. Ich kann heute nicht arbeiten. Ich gehe zum Arzt. Viele Grüße, …',
    words: ['all-a12-01-krank', 'all-a12-01-fieber', 'all-a12-01-schmerz', 'pfl-a11-01-arzt', 'all-a12-01-krankmeldung', 'all-a11-07-heute', 'all-a11-07-morgen', 'all-a12-05-anrufen'] },
  { id: 'a1-workday-pflege', level: 'A1', sphere: 'pflege', brief: 'Describe your working day in a care home or hospital in 3–5 simple sentences: which shift, when it starts, what you do, when you have a break.',
    support: 'Ich arbeite im Frühdienst. Ich fange um 6 Uhr an. Ich helfe den Bewohnern. Ich messe den Blutdruck. Um 10 Uhr mache ich Pause.',
    words: ['pfl-a11-04-schicht', 'pfl-a11-01-fruehdienst', 'pfl-a11-04-spaetdienst', 'pfl-a11-04-anfangen', 'pfl-a11-01-helfen', 'pfl-a11-03-messen', 'pfl-a11-04-pause', 'pfl-a11-04-feierabend'] },
  { id: 'a1-workday-it', level: 'A1', sphere: 'informatik', brief: 'Describe your working day as a developer in 3–5 simple sentences: when you start, which meetings and tasks you have, who you work with.',
    support: 'Ich fange um 9 Uhr an. Um 10 Uhr haben wir ein Meeting. Heute habe ich eine Aufgabe: … Ich arbeite im Team. Um 17 Uhr habe ich Feierabend.',
    words: ['inf-a11-05-arbeit', 'inf-a11-06-meeting', 'inf-a11-01-team', 'inf-a11-01-kollege', 'inf-a12-08-aufgabe', 'inf-a12-08-pause', 'inf-a11-10-feierabend', 'inf-a11-05-heute'] },
  { id: 'a2-landlord', level: 'A2', brief: 'Write an email to your landlord (40–70 words): the heating does not work, since when and in which rooms; ask for a repair and say when you are at home. Formal "Sie" with greeting and closing.',
    support: 'Sehr geehrter Herr …, seit Montag funktioniert die Heizung im Wohnzimmer nicht. Es ist sehr kalt. Können Sie die Heizung bitte reparieren lassen? Ich bin am … ab … Uhr zu Hause. Mit freundlichen Grüßen …',
    words: ['all-a12-06-vermieter', 'all-a12-06-heizung', 'inf-a11-04-funktionieren', 'all-a21-07-kaputt', 'all-a21-04-reparieren', 'all-a12-06-hausmeister', 'all-a11-07-termin', 'all-a11-08-kalt'] },
  { id: 'a2-about-me', level: 'A2', brief: 'Write a short "about me" paragraph for a job application (50–80 words): who you are, training and work experience, languages, why this job suits you. Personal details may be invented.',
    support: 'Ich heiße … und komme aus … Ich habe eine Ausbildung als … Ich habe … Jahre Berufserfahrung. Ich spreche … Ich bewerbe mich, weil …',
    words: ['all-a21-03-bewerbung', 'all-a21-03-lebenslauf', 'all-a21-03-stelle', 'all-a21-03-berufserfahrung', 'all-a22-10-ausbildung', 'all-a21-03-bewerben', 'all-a21-03-vorstellungsgespraech', 'all-a22-10-firma'] },
  { id: 'a2-shift-swap', level: 'A2', sphere: 'pflege', brief: 'Write a message to a colleague (40–70 words, informal "du"): ask to swap a shift (which day and why), offer one of your shifts in return, ask for an answer by a certain day.',
    support: 'Hallo …, kannst du am … meinen Spätdienst übernehmen? Ich habe an dem Tag einen Termin. Ich kann dafür deinen … machen. Sag mir bitte bis … Bescheid. Danke!',
    words: ['pfl-a11-04-tauschen', 'pfl-a11-04-dienstplan', 'pfl-a11-04-schicht', 'pfl-a11-04-spaetdienst', 'pfl-a11-04-nachtdienst', 'pfl-a11-04-wochenende', 'pfl-a22-09-einspringen', 'pfl-a12-10-kollegin'] },
  { id: 'a2-handover-note', level: 'A2', sphere: 'pflege', brief: 'Write a short handover note (Übergabe) for the late shift about one resident (40–70 words, details invented): eating and drinking, blood pressure, pain, what is still to do. Notes may use short sentences.',
    support: 'Zimmer 12, Frau …: Sie hat heute wenig gegessen und viel getrunken. Der Blutdruck war … Sie hat Schmerzen im … Bitte noch …',
    words: ['pfl-a12-10-uebergabe', 'pfl-a11-01-zimmer', 'pfl-a12-05-blutdruck', 'pfl-a11-05-schmerz', 'pfl-a11-06-trinken', 'pfl-a12-07-wunde', 'pfl-a21-03-dokumentieren', 'pfl-a12-10-erledigen'] },
  { id: 'a2-status-update', level: 'A2', sphere: 'informatik', brief: 'Write a status message in the team chat (40–70 words, informal): what you finished yesterday, what you work on today, one problem (e.g. a bug), and ask for help.',
    support: 'Gestern habe ich … erledigt. Heute arbeite ich an … Ich habe ein Problem: … Kann mir jemand helfen?',
    words: ['inf-a21-08-erledigen', 'inf-a2-fehler', 'inf-a22-beheben', 'inf-a22-testen', 'inf-a22-04-code-review', 'inf-a12-08-aufgabe', 'inf-a12-07-hilfe', 'inf-a22-09-sprint'] },
  { id: 'b1-explanation', level: 'B1', brief: 'Explain in simple words what a normal day at your job (or the job you are looking for) looks like (80–120 words). Give an example and ask the reader a question.',
    support: 'An einem normalen Arbeitstag … Zum Beispiel … Was meint ihr: …?', words: [] },
  { id: 'b2-argument', level: 'B2', brief: 'Argue why German skills are important for work in your field (150–200 words). Give a thesis, an argument, an example and a limitation.',
    support: 'Deutschkenntnisse sind wichtig, weil … Ein Beispiel dafür ist … Allerdings …', words: [] },
  { id: 'c1-discussion', level: 'C1', brief: 'Write a reasoned note (200–250 words): which difficulties do foreign professionals face in Germany and what helps to overcome them? Separate assumptions, conclusions and limitations. Do not invent studies.',
    support: 'Es ist zwischen … und … zu unterscheiden. Dem steht entgegen, dass … Daraus folgt …', words: [] },
];

/** Tasks of a level for a field: general ones first, then those of the field. Falls back to A1. */
export function assignmentsFor(level: string, sphere: string): Assignment[] {
  const own = assignments.filter(a => a.level === level);
  return (own.length ? own : assignments.filter(a => a.level === 'A1')).filter(a => !a.sphere || a.sphere === sphere);
}
