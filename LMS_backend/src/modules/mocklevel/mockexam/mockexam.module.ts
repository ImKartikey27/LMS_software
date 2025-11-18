import { Module } from '@nestjs/common';
import { MockexamController } from './mockexam.controller';
import { MockexamService } from './mockexam.service';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports: [
    PrismaModule
  ],
  controllers: [MockexamController],
  providers: [MockexamService]
})
export class MockexamModule {}
