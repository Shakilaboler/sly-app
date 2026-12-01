// A quick, honest look at a writing sample. Everything runs in the browser.
// It measures the text. It does not guess or invent anything.

export interface VoiceSnapshot {
  words: number;
  sentences: number;
  averageSentenceLength: number;
  /** Share of words like "I'm" or "don't". A casual voice uses more of them. */
  contractionRate: number;
  exclamations: number;
  questions: number;
  /** Most used words that carry meaning, most frequent first. */
  signatureWords: string[];
  /** Short plain-language notes about the style. */
  traits: string[];
}

export const MIN_SAMPLE_LENGTH = 50;

const STOP_WORDS = new Set(
  (
    'a about after all also am an and any are as at be because been but by can could did do does ' +
    'for from get got had has have he her here him his how i if in into is it its just me more most ' +
    'my no not now of on one only or our out over she so some than that the their them then there ' +
    'these they this to too up us very was we were what when where which who will with would you your'
  ).split(' '),
);

const round1 = (value: number) => Math.round(value * 10) / 10;

export function analyzeWriting(text: string): VoiceSnapshot | null {
  const clean = text.trim();
  if (clean.length < MIN_SAMPLE_LENGTH) return null;

  const words = clean.match(/[A-Za-z]+(?:['’][A-Za-z]+)*/g) ?? [];
  const sentenceCount = Math.max(1, clean.split(/[.!?]+(?:\s|$)/).filter((s) => s.trim()).length);
  const contractions = words.filter((word) => /['’]/.test(word)).length;
  const exclamations = (clean.match(/!/g) ?? []).length;
  const questions = (clean.match(/\?/g) ?? []).length;

  const counts = new Map<string, number>();
  for (const word of words) {
    const key = word.toLowerCase().replace(/’/g, "'");
    if (key.length < 3 || STOP_WORDS.has(key) || key.includes("'")) continue;
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  const signatureWords = [...counts.entries()]
    .filter(([, count]) => count > 1)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 5)
    .map(([word]) => word);

  const averageSentenceLength = round1(words.length / sentenceCount);
  const contractionRate = words.length ? round1((contractions / words.length) * 100) : 0;

  const traits: string[] = [];
  if (averageSentenceLength <= 12) traits.push('Short, punchy sentences');
  else if (averageSentenceLength >= 22) traits.push('Long, flowing sentences');
  else traits.push('Balanced sentence length');
  traits.push(contractionRate >= 3 ? 'Conversational tone' : 'Formal tone');
  if (exclamations / sentenceCount >= 0.2) traits.push('High energy');
  if (questions / sentenceCount >= 0.2) traits.push('Asks the reader questions');

  return {
    words: words.length,
    sentences: sentenceCount,
    averageSentenceLength,
    contractionRate,
    exclamations,
    questions,
    signatureWords,
    traits,
  };
}
