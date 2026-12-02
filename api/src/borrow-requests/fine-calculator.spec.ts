import { calculateFine } from './fine-calculator';

describe('calculateFine', () => {
  it('returns 0 when returned on time', () => {
    const fine = calculateFine(new Date('2026-12-01'), new Date('2026-12-01'));
    expect(fine).toBe(0);
  });

  it('calculates fine for late return', () => {
    const fine = calculateFine(new Date('2026-12-01'), new Date('2026-12-04'), 5);
    expect(fine).toBe(15);
  });
});