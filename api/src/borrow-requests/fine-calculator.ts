export function calculateFine(
  dueDate: Date,
  returnDate: Date,
  ratePerDay = 5,
): number {
  const due = new Date(dueDate);
  const returned = new Date(returnDate);

  // If returned on or before due date, no fine
  if (returned <= due) {
    return 0;
  }

  const diffMs = returned.getTime() - due.getTime();
  const daysLate = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

  return daysLate * ratePerDay;
}