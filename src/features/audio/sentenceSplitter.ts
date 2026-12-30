/**
 * Zerlegt deutschsprachige Texte satzweise für die Web-Speech-Queue,
 * ohne an typischen historischen/deutschen Abkürzungen oder
 * Ordnungszahlen (z. B. „25. Dezember 800“, „1. Jahrhundert“) zu trennen.
 */

const MULTI_WORD_ABBREVIATION_RE =
  /(^|[^\p{L}\p{N}])(v\.\s*Chr\.|n\.\s*Chr\.|z\.\s*B\.|u\.\s*a\.|d\.\s*h\.)(?=$|[^\p{L}\p{N}])/giu;

const SINGLE_ABBREVIATION_RE =
  /(^|[^\p{L}\p{N}])(ca|Kap|Jh|Nr|bzw|vgl|Abb|Hrsg|St)\.(?=$|[^\p{L}\p{N}])/giu;

const GERMAN_MONTH_OR_HISTORICAL_NOUN_RE =
  /(^|[^\p{L}\p{N}])(\d{1,3})\.(?=\s+(?:Januar|Jänner|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember|Jahrhundert\p{L}*|Jahrtausend\p{L}*|Jahrzehnt\p{L}*|Jahrestag\p{L}*)(?=$|[^\p{L}\p{N}]))/giu;

const SENTENCE_STARTERS = new Set([
  'aber',
  'allerdings',
  'als',
  'am',
  'an',
  'auch',
  'auf',
  'aus',
  'außerdem',
  'bei',
  'bis',
  'dabei',
  'dadurch',
  'dafür',
  'daher',
  'damals',
  'damit',
  'danach',
  'dann',
  'daran',
  'darauf',
  'darum',
  'das',
  'davon',
  'dazu',
  'dennoch',
  'der',
  'deshalb',
  'die',
  'doch',
  'dort',
  'durch',
  'ein',
  'eine',
  'einer',
  'er',
  'es',
  'für',
  'heute',
  'hier',
  'ihr',
  'im',
  'in',
  'jedoch',
  'man',
  'nach',
  'obwohl',
  'oder',
  'schließlich',
  'seit',
  'sie',
  'so',
  'somit',
  'später',
  'um',
  'und',
  'von',
  'vor',
  'während',
  'weil',
  'wenn',
  'wir',
  'zu',
  'zudem',
  'zum',
  'zunächst',
  'zur',
]);

const GENERIC_ORDINAL_RE = /(^|[^\p{L}\p{N}])(\d{1,2})\.(?=\s+(\p{L}+))/gu;

const SENTENCE_END_RE = /[.!?]+["'»”’)\]]*(?=\s|$)/g;

function createDotPlaceholder(source: string): string {
  const candidates = ['\uE000', '\uE001', '\uE002', '\uF000'];
  for (const candidate of candidates) {
    if (!source.includes(candidate)) {
      return candidate;
    }
  }
  let fallback = '\uE010';
  while (source.includes(fallback)) {
    fallback += '\uE010';
  }
  return fallback;
}

function protectDots(text: string, placeholder: string): string {
  let result = text.replace(
    MULTI_WORD_ABBREVIATION_RE,
    (_match, prefix: string, abbr: string) =>
      `${prefix}${abbr.replaceAll('.', placeholder)}`,
  );

  result = result.replace(
    SINGLE_ABBREVIATION_RE,
    (_match, prefix: string, abbr: string) => `${prefix}${abbr}${placeholder}`,
  );

  result = result.replace(
    GERMAN_MONTH_OR_HISTORICAL_NOUN_RE,
    (_match, prefix: string, digits: string) =>
      `${prefix}${digits}${placeholder}`,
  );

  result = result.replace(
    GENERIC_ORDINAL_RE,
    (match, prefix: string, digits: string, nextWord: string) => {
      const firstChar = nextWord[0] ?? '';
      const isLowercase = firstChar === firstChar.toLowerCase() && firstChar !== firstChar.toUpperCase();
      if (isLowercase || !SENTENCE_STARTERS.has(nextWord.toLowerCase())) {
        return `${prefix}${digits}${placeholder}`;
      }
      return match;
    },
  );

  return result;
}

/**
 * Teilt deutschsprachigen Fließtext in getrimmte, nicht-leere Sätze auf.
 * Bei leerem oder reinem Leerraum-Text wird `[]` zurückgegeben.
 */
export function splitGermanSentences(text: string): string[] {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (normalized.length === 0) {
    return [];
  }

  const placeholder = createDotPlaceholder(normalized);
  const protectedText = protectDots(normalized, placeholder);

  const sentences: string[] = [];
  let start = 0;

  SENTENCE_END_RE.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = SENTENCE_END_RE.exec(protectedText)) !== null) {
    const end = match.index + match[0].length;
    const chunk = protectedText.slice(start, end).trim();
    if (chunk.length > 0) {
      sentences.push(chunk.replaceAll(placeholder, '.'));
    }
    start = end;
  }

  const tail = protectedText.slice(start).trim();
  if (tail.length > 0) {
    sentences.push(tail.replaceAll(placeholder, '.'));
  }

  return sentences;
}
