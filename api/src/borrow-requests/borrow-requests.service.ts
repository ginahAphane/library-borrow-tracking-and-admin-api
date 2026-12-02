import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';
import { calculateFine } from './fine-calculator';

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateBorrowRequestDto, userId: string) {
    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookIds: dto.bookIds,
        dueDate: new Date(dto.dueDate),
        status: 'PENDING',
      },
    });
  }

  async findAll() {
    return this.prisma.borrowRequest.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async update(id: string, dto: UpdateBorrowRequestDto) {
    const existing = await this.prisma.borrowRequest.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Borrow request not found');

    let fine = existing.fine;
    let returnDate = existing.returnDate;

    if (dto.status === 'RETURNED') {
      returnDate = dto.returnDate ? new Date(dto.returnDate) : new Date();
      fine = calculateFine(existing.dueDate, returnDate, 5);
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data: {
        status: dto.status as any,
        returnDate,
        fine,
      },
    });
  }
}