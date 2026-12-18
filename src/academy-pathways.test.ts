import { describe, expect, it } from 'vitest';
import { lessons } from './data';
import { paths } from './AcademyPlatform';

describe('academy pathway coverage', () => {
  it('assigns every lesson to at least one pathway', () => {
    const assigned = new Set(paths.flatMap((path) => path.ids));
    expect(lessons.map((lesson) => lesson.id).filter((id) => !assigned.has(id))).toEqual([]);
  });

  it('places the previously unassigned lessons in their requested pathways', () => {
    const pathwayFor = (id: string) => paths.find((path) => path.ids.includes(id))?.id;
    expect(pathwayFor('EDU-SET-001')).toBe('individual');
    for (const id of ['EDU-MAP-002', 'EDU-STR-001', 'EDU-TEAM-003']) expect(pathwayFor(id)).toBe('team');
    for (const id of ['EDU-STR-002', 'EDU-IGL-001']) expect(pathwayFor(id)).toBe('adaptation');
    expect(pathwayFor('EDU-PER-001')).toBe('analysis');
    expect(pathwayFor('EDU-PRO-001')).toBe('leadership');
  });
});
