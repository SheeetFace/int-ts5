import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { statusOf } from '../common/user-status.js';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const users = await this.prisma.user.findMany({
      orderBy: { lastLoginAt: 'desc' },
      select: {
        id: true,
        name: true,
        email: true,
        isBlocked: true,
        emailVerifiedAt: true,
        lastLoginAt: true,
        createdAt: true,
      },
    });

    return {
      users: users.map((u) => ({
        id: u.id,
        name: u.name,
        email: u.email,
        status: statusOf(u),
        lastLoginAt: u.lastLoginAt,
        createdAt: u.createdAt,
      })),
    };
  }

  async block(ids: string[]) {
    const { count } = await this.prisma.user.updateMany({
      where: { id: { in: ids } },
      data: { isBlocked: true },
    });
    return { affected: count };
  }

  async unblock(ids: string[]) {
    const { count } = await this.prisma.user.updateMany({
      where: { id: { in: ids } },
      data: { isBlocked: false },
    });
    return { affected: count };
  }

  async remove(ids: string[]) {
    const { count } = await this.prisma.user.deleteMany({ where: { id: { in: ids } } });
    return { affected: count };
  }

  async deleteUnverified() {
    const { count } = await this.prisma.user.deleteMany({
      where: { isBlocked: false, emailVerifiedAt: null },
    });
    return { affected: count };
  }
}