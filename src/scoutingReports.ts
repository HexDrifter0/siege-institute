import { useEffect, type SetStateAction } from 'react';
import { useCloudAuth, useWorkspaceState } from './CloudAuth';

export type ScoutingReport = {
  id: string; name: string; platform: string; period: string; sample: number; source: string;
  maps: string; patterns: string; exceptions: string; confidence: string; response: string; date: string;
};

/** Canonical workspace key for opponent scouting reports (used by Scouting and Competitive Intelligence). */
export const SCOUTING_REPORTS_KEY = 'si_scouting_reports';
/** Legacy key written by the old Competitive Intelligence tab. Never deleted, so a rollback loses nothing. */
export const LEGACY_CI_REPORTS_KEY = 'si_ci_reports';
/** Set once the legacy reports have been copied into the canonical key. */
export const SCOUTING_MIGRATED_KEY = 'si_scouting_reports_unified';

function isReport(value: unknown): value is ScoutingReport {
  return !!value && typeof value === 'object' && typeof (value as { id?: unknown }).id === 'string';
}

export function toReportList(value: unknown): ScoutingReport[] {
  return Array.isArray(value) ? value.filter(isReport) : [];
}

/**
 * Merge canonical and legacy reports without losing any record.
 * Canonical entries win on duplicate ids; the result is newest first (stable for equal dates).
 */
export function mergeScoutingReports(primary: unknown, legacy: unknown): ScoutingReport[] {
  const seen = new Set<string>();
  const merged: ScoutingReport[] = [];
  for (const report of [...toReportList(primary), ...toReportList(legacy)]) {
    if (seen.has(report.id)) continue;
    seen.add(report.id);
    merged.push(report);
  }
  return merged
    .map((report, index) => ({ report, index }))
    .sort((a, b) => (String(b.report.date || '')).localeCompare(String(a.report.date || '')) || a.index - b.index)
    .map(({ report }) => report);
}

/** Returns the canonical list to store, or null when no migration write is needed. */
export function planScoutingMigration(primary: unknown, legacy: unknown, migrated: unknown): ScoutingReport[] | null {
  if (migrated === true) return null;
  if (toReportList(legacy).length === 0) return null;
  return mergeScoutingReports(primary, legacy);
}

export function useScoutingReports(): [ScoutingReport[], (update: SetStateAction<ScoutingReport[]>) => void] {
  const { session, workspaceReady } = useCloudAuth();
  const [primary, setPrimary] = useWorkspaceState<unknown>(SCOUTING_REPORTS_KEY, []);
  const [legacy] = useWorkspaceState<unknown>(LEGACY_CI_REPORTS_KEY, []);
  const [migrated, setMigrated] = useWorkspaceState<unknown>(SCOUTING_MIGRATED_KEY, false);
  const isMigrated = migrated === true;
  const reports = isMigrated ? toReportList(primary) : mergeScoutingReports(primary, legacy);

  useEffect(() => {
    if (!session || !workspaceReady) return;
    const next = planScoutingMigration(primary, legacy, migrated);
    if (!next) return;
    setPrimary(next);
    setMigrated(true);
  }, [session?.user.id, workspaceReady, isMigrated, toReportList(legacy).length]);

  const setReports = (update: SetStateAction<ScoutingReport[]>) => {
    setPrimary((previous: unknown) => {
      const base = isMigrated ? toReportList(previous) : mergeScoutingReports(previous, legacy);
      return typeof update === 'function' ? update(base) : update;
    });
    if (!isMigrated) setMigrated(true);
  };

  return [reports, setReports];
}
