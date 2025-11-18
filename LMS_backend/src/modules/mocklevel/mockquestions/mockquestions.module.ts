import { Module } from '@nestjs/common';
import { MockquestionsController } from './mockquestions.controller';
import { MockquestionsService } from './mockquestions.service';
import { PrismaModule } from 'src/prisma/prisma.module';
import { UploadModule } from 'src/modules/upload/upload.module';

@Module({
  imports: [
    PrismaModule,
    UploadModule
  ],
  controllers: [MockquestionsController],
  providers: [MockquestionsService]
})
export class MockquestionsModule {}
