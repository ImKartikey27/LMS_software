import { Module } from '@nestjs/common';
import { PracticequestionsController } from './practicequestions.controller';
import { PracticequestionsService } from './practicequestions.service';
import { PrismaModule } from 'src/prisma/prisma.module';
import { UploadModule } from '../upload/upload.module';

@Module({
  imports: [PrismaModule,UploadModule],
  controllers: [PracticequestionsController],
  providers: [PracticequestionsService]
})
export class PracticequestionsModule {}
