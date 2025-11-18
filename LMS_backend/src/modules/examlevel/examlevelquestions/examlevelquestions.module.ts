import { Module } from '@nestjs/common';
import { ExamlevelquestionsController } from './examlevelquestions.controller';
import { ExamlevelquestionsService } from './examlevelquestions.service';
import { PrismaModule } from 'src/prisma/prisma.module';
import { UploadModule } from 'src/modules/upload/upload.module';

@Module({
  imports: [
    PrismaModule,
    UploadModule
  ],
  controllers: [ExamlevelquestionsController],
  providers: [ExamlevelquestionsService]
})
export class ExamlevelquestionsModule {}
