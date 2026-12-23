import { Body, Controller, Get, Post } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { BulkIdsDto } from './dto/bulk-ids.dto.js';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Post('block')
  block(@Body() dto: BulkIdsDto) {
    return this.usersService.block(dto.ids);
  }

  @Post('unblock')
  unblock(@Body() dto: BulkIdsDto) {
    return this.usersService.unblock(dto.ids);
  }

  @Post('delete')
  remove(@Body() dto: BulkIdsDto) {
    return this.usersService.remove(dto.ids);
  }

  @Post('delete-unverified')
  deleteUnverified() {
    return this.usersService.deleteUnverified();
  }
}