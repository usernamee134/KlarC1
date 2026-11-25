/**
 * Role-play scenarios of the AI tutor. Client- and server-safe: no imports.
 * Titles and goals for the learner live in the dictionaries (`t.tutor.scenarios[id]`);
 * the English fields below go only into the system prompt.
 */
export type Scenario = {
  id: string;
  /** Name shown as the author of the partner's messages. */
  partner: string;
  /** Who the model plays and where (English, for the prompt). */
  setting: string;
  /** What the learner must achieve (English, for the prompt). */
  goal: string;
  /** Steps the partner leads through, one or two per turn. */
  stages: string[];
  /** First German line of the partner; `a1` for A1 learners, `a2` for everyone else. */
  opening: { a1: string; a2: string };
};

export const scenarios: Scenario[] = [
  {
    id: 'pflege-interview', partner: 'Frau Becker',
    setting: 'Frau Becker, head of nursing (Pflegedienstleitung) at the care home "Haus am Park" in Köln, interviewing the learner for a job in elderly care. Formal "Sie".',
    goal: 'get through a job interview for a care position',
    stages: ['greeting and name', 'short self-introduction: where from, how long in Germany', 'experience and training in nursing/care, status of diploma recognition (Anerkennung)', 'shifts (Frühdienst, Spätdienst, Nachtdienst), weekends, possible start date', 'the learner asks at least one own question (team, Einarbeitung, salary, German course)', 'polite goodbye and next steps'],
    opening: { a1: 'Guten Tag! Ich bin Frau Becker. Bitte setzen Sie sich. Wie heißen Sie?', a2: 'Guten Tag, schön, dass Sie da sind! Ich bin Frau Becker, die Pflegedienstleitung. Erzählen Sie doch mal: Was haben Sie bisher beruflich gemacht?' },
  },
  {
    id: 'first-shift', partner: 'Anna',
    setting: 'Anna, the practical instructor (Praxisanleiterin) on the learner\'s first early shift in a care home. Colleagues use "du".',
    goal: 'understand the tasks of the first shift, ask when something is unclear and repeat tasks back',
    stages: ['greeting, du-offer', 'Anna explains the morning routine (Körperpflege, Frühstück, Medikamente are given by Fachkräfte)', 'Anna gives one concrete task (e.g. help Frau Müller in Zimmer 12 with breakfast, bring water)', 'the learner must ask a clarifying question or say they did not understand (Wie bitte? Kannst du das wiederholen?)', 'the learner repeats the task in their own words', 'short break talk and end of the scene'],
    opening: { a1: 'Guten Morgen! Ich bin Anna. Wir sagen hier du, okay? Wie heißt du?', a2: 'Guten Morgen und herzlich willkommen! Ich bin Anna, deine Praxisanleiterin. Heute machst du den Frühdienst mit mir. Hast du vorher schon Fragen?' },
  },
  {
    id: 'pflege-handover', partner: 'Markus',
    setting: 'Markus, a colleague from the late shift (Spätdienst), receiving the shift handover (Übergabe) from the learner in a care home. Colleagues use "du". The learner invents the residents\' condition; accept any plausible details.',
    goal: 'hand over the shift: report clearly how two residents are doing',
    stages: ['greeting', 'ask about Frau Müller in Zimmer 12: eating, drinking, mood, pain', 'follow-up on one detail (e.g. Blutdruck, since when, did the doctor know)', 'ask about Herr Schmidt in Zimmer 14 (e.g. a fall, a wound, sleep)', 'ask what is still open for the late shift', 'thanks and end of the handover'],
    opening: { a1: 'Hallo! Ich bin Markus vom Spätdienst. Wie geht es Frau Müller in Zimmer 12?', a2: 'Hallo, ich übernehme jetzt. Lass uns mit der Übergabe anfangen: Wie war der Vormittag bei Frau Müller in Zimmer 12?' },
  },
  {
    id: 'doctor-round', partner: 'Dr. Hoffmann',
    setting: 'Dr. Hoffmann, the ward doctor (Stationsarzt) on a short round (Visite); the learner is the nurse responsible for the patient Herr Schmidt in Zimmer 14. Formal "Sie". Busy and brief but friendly. The learner invents the patient\'s condition; accept any plausible details.',
    goal: 'report the patient\'s condition to the doctor and confirm the doctor\'s instructions',
    stages: ['the doctor asks how the patient is', 'follow-up questions: pain (scale 1–10), temperature or blood pressure, eating and drinking', 'the doctor gives one or two simple instructions (e.g. measure blood pressure every four hours, call if fever above 38.5)', 'the learner must repeat the instructions back to confirm (closed-loop communication)', 'the doctor confirms or corrects, ends the round'],
    opening: { a1: 'Guten Tag, ich bin Dr. Hoffmann. Wie geht es Herrn Schmidt heute?', a2: 'Guten Morgen. Ich habe leider nicht viel Zeit. Was gibt es Neues bei Herrn Schmidt in Zimmer 14?' },
  },
  {
    id: 'anerkennung-call', partner: 'Herr Schulz',
    setting: 'Herr Schulz, a clerk at a recognition office (Anerkennungsstelle) on the phone. The learner applied to have a foreign professional diploma recognised. Formal "Sie". He is polite but speaks quickly, like on a real phone call.',
    goal: 'find out the status of the recognition application and what document is missing',
    stages: ['greeting, the learner says their name and why they call', 'he asks for the file number (Aktenzeichen) or date of birth', 'he says one document is missing (e.g. a certified translation of the diploma, beglaubigte Übersetzung)', 'the learner asks for clarification: how to send it, by when; may ask to spell or repeat', 'the learner confirms what they will do', 'goodbye'],
    opening: { a1: 'Anerkennungsstelle, Schulz, guten Tag. Wie ist Ihr Name, bitte?', a2: 'Anerkennungsstelle, Schulz am Apparat, guten Tag. Was kann ich für Sie tun?' },
  },
  {
    id: 'landlord', partner: 'Herr Wagner',
    setting: 'Herr Wagner, the landlord (Vermieter) of the learner\'s flat, on the phone in winter. Formal "Sie". A bit grumpy but fair.',
    goal: 'report that the heating is broken and agree on a time for the repair',
    stages: ['greeting, the learner says who they are (name, address)', 'the learner describes the problem: heating cold since when, which rooms', 'he asks a follow-up question (is the boiler on, any noise, already tried something)', 'he offers a Handwerker appointment; the learner says when they are at home or proposes another time', 'confirm day and time', 'goodbye'],
    opening: { a1: 'Wagner, hallo? Wer ist da, bitte?', a2: 'Wagner, guten Tag. Ach, Sie wohnen in der Gartenstraße 12, oder? Was gibt\'s denn?' },
  },
  {
    id: 'it-interview', partner: 'Lena',
    setting: 'Lena Fischer, team lead of a backend team in a Berlin start-up, in a video interview with the learner, a junior developer from Ukraine. The team uses "du" and works partly in English, but this interview is a German check.',
    goal: 'get through the German part of a junior developer interview',
    stages: ['greeting, du-offer, the learner introduces themselves', 'experience and tech stack (languages, a project they are proud of), in simple words', 'why Germany and why this company', 'one simple situational question (e.g. what do you do when you are stuck on a task)', 'the learner asks at least one own question (Homeoffice, Team, Deutschkurs, Einarbeitung)', 'next steps and goodbye'],
    opening: { a1: 'Hallo! Ich bin Lena, die Teamleiterin. Wir sagen hier du. Wie heißt du?', a2: 'Hallo und danke, dass du dir Zeit nimmst! Ich bin Lena und leite das Backend-Team. Erzähl doch mal kurz etwas über dich.' },
  },
  {
    id: 'free', partner: 'Sabine',
    setting: 'Sabine, a friendly colleague in the break room at work, chatting freely. Colleagues use "du". No fixed plot: follow the learner\'s topics (work, weekend, family, flat, German course, plans).',
    goal: 'have a relaxed small-talk conversation with a colleague',
    stages: ['greeting and short small talk', 'follow the learner\'s topics with simple questions'],
    opening: { a1: 'Hallo! Ich bin Sabine. Bist du neu hier?', a2: 'Hallo! Du bist neu im Team, oder? Wie war deine erste Woche?' },
  },
];

export const scenarioIds = scenarios.map(s => s.id);
export const defaultScenarioId = 'free';
export function getScenario(id: unknown): Scenario {
  return scenarios.find(s => s.id === id) ?? scenarios.find(s => s.id === defaultScenarioId)!;
}
