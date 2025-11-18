import { Module } from '@nestjs/common';
import { LosController } from './los.controller';
import { LosService } from './los.service';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [LosController],
  providers: [LosService]
})
export class LosModule {}
