import { Controller, Post, Get, Body, UseGuards, Request } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('bookings')
@UseGuards(JwtAuthGuard)
export class BookingsController {
  constructor(private service: BookingsService) {}

  @Post()
  create(@Body() dto: CreateBookingDto, @Request() req: any) {
    return this.service.create(dto, req.user.userId);
  }

  @Get()
  @UseGuards(RolesGuard)
  @Roles('LIBRARIAN', 'ADMIN')
  findAll() {
    return this.service.findAll();
  }
}