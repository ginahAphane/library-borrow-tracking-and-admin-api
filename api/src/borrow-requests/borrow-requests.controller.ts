import { Controller, Post, Patch, Get, Body, Param, UseGuards, Request } from '@nestjs/common';
import { BorrowRequestsService } from './borrow-requests.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('borrow-requests')
@UseGuards(JwtAuthGuard)
export class BorrowRequestsController {
  constructor(private service: BorrowRequestsService) {}

  @Post()
  create(@Body() dto: CreateBorrowRequestDto, @Request() req: any) {
    return this.service.create(dto, req.user.userId);
  }

  @Get()
  @UseGuards(RolesGuard)
  @Roles('LIBRARIAN', 'ADMIN')
  findAll() {
    return this.service.findAll();
  }

  @Patch(':id')
  @UseGuards(RolesGuard)
  @Roles('LIBRARIAN', 'ADMIN')
  update(@Param('id') id: string, @Body() dto: UpdateBorrowRequestDto) {
    return this.service.update(id, dto);
  }
}