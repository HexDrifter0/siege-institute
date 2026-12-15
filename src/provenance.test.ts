import { describe, expect, it } from 'vitest';
import { maps } from './data';
import { playerProfiles } from './playerProfiles';
describe('editorial provenance',()=>{it('requires sourceUrl and verifiedAt for verified maps and profiles',()=>{for(const record of [...maps,...playerProfiles])if(record.statusReview==='verified'){expect(record.sourceUrl).toMatch(/^https?:\\/\\//);expect(record.verifiedAt).toMatch(/^\\d{4}-\\d{2}-\\d{2}T/);}});});
