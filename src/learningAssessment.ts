type Language = 'en' | 'es';
type Copy = { en: string; es: string };
export type ConceptQuestion = {
  q: Copy;
  o: Copy[];
  a: number;
  why: Copy;
};

const distractors: Copy[] = [
  {
    en: 'Treat the initial plan as fixed, regardless of new information.',
    es: 'Mantener el plan inicial aunque aparezca información nueva.'
  },
  {
    en: 'Judge the decision only by its final outcome.',
    es: 'Valorar la decisión únicamente por su resultado final.'
  }
];

export function createConceptQuestion(
  lessonId: string,
  conceptIndex: number,
  concept: string,
  lang: Language
): ConceptQuestion {
  const seed = [...lessonId].reduce((total, character) => total + character.charCodeAt(0), 0);
  const correctIndex = (seed + conceptIndex) % 3;
  const options = Array.from({ length: 3 }, (_, index) => (
    index === correctIndex ? { en: concept, es: concept } : distractors[(index + conceptIndex) % distractors.length]
  ));

  return {
    q: {
      en: `Which statement best represents concept ${conceptIndex + 1} in this lesson?`,
      es: `¿Qué afirmación representa mejor el concepto ${conceptIndex + 1} de esta lección?`
    },
    o: options,
    a: correctIndex,
    why: {
      en: 'This principle is part of the lesson’s core content. Check the explanation against the scenario, not the answer position.',
      es: 'Este principio forma parte del contenido central de la lección. Comprueba la explicación con la situación, no con la posición de la respuesta.'
    }
  };
}
