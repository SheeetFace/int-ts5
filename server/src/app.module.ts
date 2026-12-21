import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { existsSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { AppController } from './app.controller.js';
import { PrismaService } from './prisma.service.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const clientDist = join(__dirname, '..', '..', 'client', 'dist');

@Module({
  imports: existsSync(clientDist)
    ? [ServeStaticModule.forRoot({ rootPath: clientDist, exclude: ['/api/{*splat}'] })]
    : [],
  controllers: [AppController],
  providers: [PrismaService],
})
export class AppModule {}