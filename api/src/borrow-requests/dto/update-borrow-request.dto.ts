export class UpdateBorrowRequestDto {
  status?: 'PENDING' | 'APPROVED' | 'BORROWED' | 'RETURNED';
  returnDate?: string;
}
