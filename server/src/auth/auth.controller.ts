import { Body, Controller, Get, HttpCode, Post, Query, Res } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { Public } from '../common/public.decorator.js';
import { CurrentUser } from '../common/current-user.decorator.js';
import type { Response } from 'express';
import type { SessionUser } from '../common/user-status.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @Public()
  @Post('register')
  register(@Body() dto: RegisterDto, @Res({ passthrough: true }) response: Response) {
    return this.authService.register(dto, response);
  }

  @Public()
  @Post('login')
  login(@Body() dto: LoginDto, @Res({ passthrough: true }) response: Response) {
    return this.authService.login(dto, response);
  }

  @Get('session')
  session(@CurrentUser() user: SessionUser) {
    return user;
  }

  @Post('sign-out')
  @HttpCode(204)
  signOut(@Res({ passthrough: true }) response: Response) {
    this.authService.signOut(response);
  }

  @Public()
  @Get('verify')
  async verify(@Query('token') token: string, @Res() res: Response) {
    const ok = await this.authService.verify(token);
    return res.redirect(`/login?verified=${ok ? 'ok' : 'invalid'}`);
  }
}