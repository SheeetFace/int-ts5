import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service.js';
import { statusOf, type SessionUser } from '../common/user-status.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import type { Response } from 'express';

@Injectable()
export class AuthService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly jwt: JwtService,
    ) { }

    async register(dto: RegisterDto, response: Response): Promise<SessionUser> {
        const passwordHash = await bcrypt.hash(dto.password, 10);
        try {
            const user = await this.prisma.user.create({
                data: {
                    name: dto.name.trim(),
                    email: dto.email.trim().toLowerCase(),
                    passwordHash,
                    lastLoginAt: new Date(),
                },
            });
            return this.issueSession(user, response);
        } catch (e) {
            if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2002') {
                throw new ConflictException('Email already registered');
            }
            throw e;
        }
    }

    async login(dto: LoginDto, response: Response): Promise<SessionUser> {
        const user = await this.prisma.user.findUnique({
            where: { email: dto.email.trim().toLowerCase() },
        });
        if (!user || !(await bcrypt.compare(dto.password, user.passwordHash))) {
            throw new UnauthorizedException('Invalid e-mail or password');
        }
        if (user.isBlocked) throw new UnauthorizedException('Your account is blocked');

        await this.prisma.user.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });
        return this.issueSession(user, response, dto.remember);
    }

    signOut(response: Response) {
        response.clearCookie('session', { httpOnly: true, sameSite: 'lax' });
    }

    private async issueSession(
        user: { id: string; name: string; email: string; isBlocked: boolean; emailVerifiedAt: Date | null },
        response: Response,
        remember = false,
    ): Promise<SessionUser> {
        const token = await this.jwt.signAsync({ sub: user.id });
        response.cookie('session', token, {
            httpOnly: true,
            sameSite: 'lax',
            secure: process.env.NODE_ENV === 'production',
            maxAge: remember ? 7 * 24 * 60 * 60 * 1000 : undefined,
        });
        return { id: user.id, name: user.name, email: user.email, status: statusOf(user) };
    }
}