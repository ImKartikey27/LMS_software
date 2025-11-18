import { Module } from '@nestjs/common';
import { SubtopicController } from './subtopic.controller';
import { SubtopicService } from './subtopic.service';
import { PrismaModule } from 'src/prisma/prisma.module';
import { UploadModule } from '../upload/upload.module';

@Module({
  imports:[PrismaModule,
    UploadModule
  ],
  controllers: [SubtopicController],
  providers: [SubtopicService]
})
export class SubtopicModule {}
