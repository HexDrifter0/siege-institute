import { describe, expect, it } from 'vitest';
import { maps } from './data';
import { playerProfiles } from './playerProfiles';

describe('editorial provenance', () => {
  it('requires sourceUrl and verifiedAt for every verified map', () => {
    for (const record of maps) {
      if (record.statusReview === 'verified') {
        expect(record.sourceUrl, record.name).toMatch(/^https?:\/\//);
        expect(record.verifiedAt, record.name).toMatch(/^\d{4}-\d{2}-\d{2}T/);
      }
    }
  });
  it('requires sourceUrl and verifiedAt for every verified player profile', () => {
    for (const record of playerProfiles) {
      if (record.statusReview === 'verified') {
        expect(record.sourceUrl, record.name).toMatch(/^https?:\/\//);
        expect(record.verifiedAt, record.name).toMatch(/^\d{4}-\d{2}-\d{2}T/);
      }
    }
  });
});
