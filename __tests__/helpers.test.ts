import { calculateProgress, formatDate } from '../src/screens/utils/helpers';

describe('calculateProgress', () => {
  it('returns the fulfilled ratio', () => expect(calculateProgress(45, 100)).toBe(0.45));
  it('is capped at 1', () => expect(calculateProgress(150, 100)).toBe(1));
  it('returns 0 when nothing is required', () => expect(calculateProgress(5, 0)).toBe(0));
});

describe('formatDate', () => {
  it('includes the year', () => expect(formatDate('2026-03-15T12:00:00Z')).toContain('2026'));
});
