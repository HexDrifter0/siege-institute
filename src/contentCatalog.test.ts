import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { lessons } from './data';

const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
const curriculum = readFileSync(new URL('../docs/ACADEMY-CURRICULUM.md', import.meta.url), 'utf8');

describe('Academy content catalogue', () => {
  it('keeps the README lesson count aligned with the runtime catalogue', () => {
    const match = readme.match(/\*\*(\d+) Academy lessons\*\*/);
    expect(match, 'README must publish the Academy lesson count').not.toBeNull();
    expect(Number(match?.[1])).toBe(lessons.length);
  });

  it('keeps the curriculum register aligned with the runtime lesson IDs', () => {
    const registeredIds = [...curriculum.matchAll(/^- (EDU-[A-Z0-9-]+) — /gm)].map(match => match[1]);
    const runtimeIds = lessons.map(lesson => lesson.id);

    expect(new Set(runtimeIds).size).toBe(runtimeIds.length);
    expect(registeredIds.sort()).toEqual([...runtimeIds].sort());
  });
});
