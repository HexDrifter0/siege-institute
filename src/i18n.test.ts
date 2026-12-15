import { describe, expect, it } from 'vitest';
import { translateText } from './i18n';

describe('public interface translations', () => {
  it('translates key overview and tool copy into Spanish', () => {
    expect(translateText('A living institution dedicated to the study, teaching and competitive development of Rainbow Six Siege.', 'es')).toContain('Una institución');
    expect(translateText('Normalized hip-fire sensitivity', 'es')).toBe('Sensibilidad normalizada desde la cadera');
    expect(translateText('Describe what you want to improve and how you will measure progress.', 'es')).toContain('Describe qué quieres mejorar');
  });
});
