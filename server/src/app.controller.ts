import { Body, ConflictException, Controller, Get, Post } from '@nestjs/common';
import { PrismaService } from './prisma.service.js';

@Controller()
export class AppController {
  constructor(private readonly prisma: PrismaService) { }

  @Get('test')
  test() { return { ok: true }; }

  @Post('test-register')
  async testRegister(@Body() body: { name: string; email: string }) {
    try {
      const user = await this.prisma.user.create({
        data: { name: body.name, email: body.email.trim() },
      });
      return { id: user.id, email: user.email };
    } catch (e: any) {
      if (e?.code === 'P2002') {
        throw new ConflictException('Email already registered');
      }
      throw e;
    }
  }
}