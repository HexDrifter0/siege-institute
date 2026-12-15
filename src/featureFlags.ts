export const featureFlags = {
  scouting: import.meta.env.VITE_FLAG_SCOUTING === 'true',
  rankFeatures: import.meta.env.VITE_FLAG_RANK_FEATURES === 'true',
  teamTools: import.meta.env.VITE_FLAG_TEAM_TOOLS === 'true',
  rankUpload: import.meta.env.VITE_FLAG_RANK_UPLOAD === 'true',
  competitive: import.meta.env.VITE_FLAG_COMPETITIVE === 'true',
} as const;
