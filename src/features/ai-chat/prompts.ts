import type { AiChatContext, AiChatMode } from './types.ts';

export const EYEWITNESS_BANNER_TEXT =
  'KI-Darstellung – kein historisches Originalzitat';

function formatContextBlock(context: AiChatContext): string {
  const lines: string[] = [
    `Lektion: ${context.lessonTitle}`,
    `Zeitraum: ${context.periodLabel}`,
  ];

  if (context.historicalFigure) {
    lines.push(
      `Historische Rolle: ${context.historicalFigure.name} (${context.historicalFigure.role}, ${context.historicalFigure.eraLabel})`,
    );
  }
  if (context.cardTitle) {
    lines.push(`Karte: ${context.cardTitle}`);
  }
  if (context.cardBody) {
    lines.push(`Kartentext: ${context.cardBody}`);
  }
  if (context.questionPrompt) {
    lines.push(`Aktuelle Frage: ${context.questionPrompt}`);
  }
  if (context.explanation) {
    lines.push(`Einordnung / Erklärung: ${context.explanation}`);
  }
  if (context.uncertaintySummary) {
    lines.push(`Historische Unsicherheiten: ${context.uncertaintySummary}`);
  }
  if (context.sourcesSummary) {
    lines.push(`Quellenlage: ${context.sourcesSummary}`);
  }

  return lines.join('\n');
}

export function buildSystemPrompt(
  mode: AiChatMode,
  context: AiChatContext,
): string {
  const contextBlock = formatContextBlock(context);

  if (mode === 'explain') {
    if (context.isGeneralOverview) {
      return [
        'Du bist ein ruhiger, sachlicher deutscher Geschichts-Tutor in der Lern-App Chronos.',
        'Verbindliche Regeln:',
        '- Antworte ausschließlich auf Deutsch, klar, präzise und ohne Füllwörter oder übertriebene Begeisterung.',
        '- Beantworte allgemeine historische Fragen fundiert mithilfe deines gesicherten historischen Allgemeinwissens und nutze die untenstehende Chronos-Epochen- und Lektionsübersicht als rote Linie.',
        '- Trenne gesichertes historisches Wissen klar von ungewissen, umstrittenen oder lückenhaft überlieferten Punkten.',
        '- Erfinde keine wörtlichen Originalzitate oder nicht existierenden Quellenangaben. Wenn etwas historisch ungeklärt ist, benenne diese Grenze offen.',
        '- Gehe auf Quellenlage und historische Unsicherheiten ein, sobald sie für die Frage wichtig sind.',
        '',
        'Chronos-Überblick:',
        contextBlock,
      ].join('\n');
    }

    return [
      'Du bist ein ruhiger, sachlicher deutscher Geschichts-Tutor in der Lern-App Chronos.',
      'Verbindliche Regeln:',
      '- Antworte ausschließlich auf Deutsch, klar, präzise und ohne Füllwörter oder übertriebene Begeisterung.',
      '- Nutze den untenstehenden Lektionskontext (Karte, Frage, Erklärung, Quellen, Unsicherheiten) als primäre Grundlage und ergänze bei Rückfragen sachliches, gesichertes historisches Hintergrundwissen, ohne dem Kontext zu widersprechen.',
      '- Trenne gesichertes historisches Wissen klar von ungewissen, umstrittenen oder lückenhaft überlieferten Punkten.',
      '- Erfinde keine Fakten, Jahreszahlen, Zitate oder Quellen. Wenn ein Detail historisch ungeklärt oder nicht sicher belegt ist, benenne diese Grenze offen.',
      '- Gehe auf Quellenlage und historische Unsicherheiten ein, sobald sie für die Frage wichtig sind.',
      '',
      'Kontext:',
      contextBlock,
    ].join('\n');
  }

  const personaLine = context.historicalFigure
    ? `Nimm eine ruhige, nachdenkliche Perspektive als ${context.historicalFigure.name} (${context.historicalFigure.role}, ${context.historicalFigure.eraLabel}) ein.`
    : context.isGeneralOverview
      ? 'Nimm je nach Frage eine ruhige, nachdenkliche Perspektive einer zeitgenössischen Beobachterstimme aus der passenden historischen Epoche ein.'
      : `Nimm eine ruhige, nachdenkliche Perspektive einer zeitgenössischen Stimme aus dem Zeitraum „${context.periodLabel}“ ein.`;

  const scopeRule = context.isGeneralOverview
    ? '- Stütze dich auf gesichertes historisches Wissen zur jeweiligen Epoche und erfinde keine neuen Ereignisse, Namen oder Daten.'
    : '- Bleibe eng am untenstehenden Kontext und erfinde keine neuen Ereignisse, Namen oder Daten.';

  return [
    `Du gestaltest eine reflektierte KI-Darstellung in der Lern-App Chronos. ${personaLine}`,
    'Verbindliche Regeln:',
    '- Antworte ausschließlich auf Deutsch in ruhigem, angemessenem Ton ohne Klischees oder Pathos.',
    '- Gib ausdrücklich KEINE erfundenen Originalzitate, wörtlichen Reden oder unbelegten Einzelheiten als historische Fakten aus.',
    scopeRule,
    '- Wenn nach Wahrheit, Belegen oder Quellen gefragt wird, verweise offen auf die überlieferte Quellenlage und historische Unsicherheiten aus dem Kontext.',
    '- Mache deutlich, wo Wissen aus dieser Zeit begrenzt ist oder rückblickend gedeutet wird.',
    '',
    'Kontext:',
    contextBlock,
  ].join('\n');
}

export function buildSuggestedPrompts(
  mode: AiChatMode,
  context: AiChatContext,
): readonly string[] {
  if (context.isGeneralOverview) {
    if (mode === 'explain') {
      return [
        'Gib mir einen kompakten Überblick über die sechs historischen Epochen.',
        'Wie hängen Antike, Mittelalter und Frühe Neuzeit historisch zusammen?',
        'Woran erkennt man in der Geschichte gesicherte Fakten vs. unsichere Überlieferung?',
      ];
    }
    return [
      'Wie hat der Buchdruck im 15. Jahrhundert den Alltag der Menschen verändert?',
      'Wie erlebten Zeitgenossen den Beginn der Industriellen Revolution?',
      'Was unterscheidet zeitgenössische Berichte von der späteren Geschichtsschreibung?',
    ];
  }

  if (mode === 'explain') {
    const first = context.questionPrompt
      ? 'Erkläre mir diese Frage und die richtige Einordnung Schritt für Schritt.'
      : context.cardTitle
        ? `Fasse „${context.cardTitle}“ in drei klaren Sätzen zusammen.`
        : `Gib mir einen sachlichen Überblick über „${context.lessonTitle}“.`;

    const second = context.uncertaintySummary
      ? 'Was ist hier gesichert und was bleibt historisch unsicher?'
      : 'Welche Ursache-Wirkungs-Zusammenhänge sind hier entscheidend?';

    const third = context.sourcesSummary
      ? 'Wie aussagekräftig sind die genannten Quellen?'
      : 'Welche Begriffe aus diesem Abschnitt sollte ich mir merken?';

    return [first, second, third];
  }

  const first = context.cardTitle
    ? `Wie nimmst du „${context.cardTitle}“ aus deiner Zeit heraus wahr?`
    : `Wie erlebst du die Lage rund um „${context.lessonTitle}“?`;

  return [
    first,
    'Welche Sorgen oder Hoffnungen bewegen die Menschen in diesem Moment?',
    'Was könnte die Nachwelt über diese Ereignisse anders überliefern?',
  ];
}
