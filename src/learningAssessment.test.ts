import { describe, expect, it } from 'vitest';
import { createConceptQuestion } from './learningAssessment';

describe('createConceptQuestion', () => {
  it('places the correct concept at its declared answer index', () => {
    const concepts = ['Map control is purposeful space', 'Utility has opportunity cost', 'A callout must be actionable'];
    const questions = concepts.map((concept, index) => createConceptQuestion('EDU-FND-001', index, concept, 'en'));

    questions.forEach((question, index) => {
      expect(question.o).toHaveLength(3);
      expect(question.a).toBeGreaterThanOrEqual(0);
      expect(question.a).toBeLessThan(3);
      expect(question.o[question.a].en).toBe(concepts[index]);
      expect(new Set(question.o.map(option => option.en)).size).toBe(3);
    });
  });

  it('does not make the first answer position a fixed pattern', () => {
    const questions = [0, 1, 2].map(index =>
      createConceptQuestion('EDU-FND-001', index, `Concept ${index}`, 'en')
    );

    expect(new Set(questions.map(question => question.a))).toEqual(new Set([0, 1, 2]));
  });

  it('localises the question, options and explanation', () => {
    const question = createConceptQuestion('EDU-TEAM-001', 0, 'La información debe permitir actuar.', 'es');

    expect(question.q.es).toContain('concepto');
    expect(question.o[question.a].es).toBe('La información debe permitir actuar.');
    expect(question.why.es.length).toBeGreaterThan(20);
  });
});
