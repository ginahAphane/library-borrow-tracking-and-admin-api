import { Injectable, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateBookingDto, userId: string) {
    // Conflict check - must be findFirst before creating
    const existing = await this.prisma.booking.findFirst({
      where: {
        space: dto.space,
        date: dto.date,
        status: { not: 'CANCELLED' },
        AND: [
          { startTime: { lt: dto.endTime } },
          { endTime: { gt: dto.startTime } },
        ],
      },
    });

    if (existing) {
      throw new ConflictException(
        'This space is already booked for the selected time',
      );
    }

    return this.prisma.booking.create({
      data: {
        userId,
        space: dto.space,
        date: dto.date,
        startTime: dto.startTime,
        endTime: dto.endTime,
        status: 'PENDING',
      },
    });
  }

  async findAll() {
    return this.prisma.booking.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }
}