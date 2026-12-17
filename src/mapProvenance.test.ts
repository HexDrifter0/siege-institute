import { describe, expect, it } from 'vitest';
import { getMapProvenance } from './mapProvenance';

const completeRecord = {
  sourceName: 'Ubisoft map reference',
  sourceUrl: 'https://www.ubisoft.com/en-us/game/rainbow-six/siege/game-info/maps',
  verifiedAt: '2026-12-17',
  statusReview: 'verified' as const
};

describe('getMapProvenance', () => {
  it('marks a dossier verified only when review, source and date are present', () => {
    expect(getMapProvenance(completeRecord)).toEqual({ isVerified: true, reason: 'verified' });
  });

  it('does not trust a verified flag without a source URL', () => {
    expect(getMapProvenance({ ...completeRecord, sourceUrl: '' })).toEqual({
      isVerified: false,
      reason: 'missing-source'
    });
  });

  it('does not trust a verified flag without a valid review date', () => {
    expect(getMapProvenance({ ...completeRecord, verifiedAt: 'not-a-date' })).toEqual({
      isVerified: false,
      reason: 'missing-date'
    });
  });

  it('keeps records explicitly awaiting review unverified', () => {
    expect(getMapProvenance({ ...completeRecord, statusReview: 'needs_review' })).toEqual({
      isVerified: false,
      reason: 'needs-review'
    });
  });
});
