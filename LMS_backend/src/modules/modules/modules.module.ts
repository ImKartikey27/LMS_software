import { Module } from '@nestjs/common';
import { ModulesController } from './modules.controller';
import { ModulesService } from './modules.service';
import { PrismaModule } from 'src/prisma/prisma.module';
import { UploadService } from '../upload/upload.service';
import { UploadModule } from '../upload/upload.module';

@Module({
  imports: [
    PrismaModule,
    UploadModule
  ],
  controllers: [ModulesController],
  providers: [ModulesService]
})
export class ModulesModule {}
