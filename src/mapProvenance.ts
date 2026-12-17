export type MapProvenanceRecord = {
  sourceName?: string;
  sourceUrl?: string;
  verifiedAt?: string;
  statusReview?: 'verified' | 'needs_review';
};

export type MapProvenanceResult = {
  isVerified: boolean;
  reason: 'verified' | 'needs-review' | 'missing-source' | 'missing-date';
};

export function getMapProvenance(record: MapProvenanceRecord): MapProvenanceResult {
  if (record.statusReview !== 'verified') {
    return { isVerified: false, reason: 'needs-review' };
  }

  const sourceName = record.sourceName?.trim();
  const sourceUrl = record.sourceUrl?.trim();
  let validSourceUrl = false;

  if (sourceUrl) {
    try {
      const parsed = new URL(sourceUrl);
      validSourceUrl = parsed.protocol === 'https:' || parsed.protocol === 'http:';
    } catch {
      validSourceUrl = false;
    }
  }

  if (!sourceName || !validSourceUrl) {
    return { isVerified: false, reason: 'missing-source' };
  }

  const verifiedAt = record.verifiedAt?.trim();
  if (!verifiedAt || !Number.isFinite(Date.parse(verifiedAt))) {
    return { isVerified: false, reason: 'missing-date' };
  }

  return { isVerified: true, reason: 'verified' };
}
