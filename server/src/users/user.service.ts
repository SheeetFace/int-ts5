import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { statusOf } from '../common/user-status.js';

@Injectable()
export class UserService {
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
}