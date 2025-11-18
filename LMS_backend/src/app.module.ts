import { Module } from '@nestjs/common';
import { AppController, CustomController } from './app.controller';
import { AuthModule } from './modules/auth/auth.module';
import {PrismaModule} from "./prisma/prisma.module"
import {ConfigModule, ConfigService} from "@nestjs/config"
import { ResendModule } from 'nestjs-resend';
import { ModulesModule } from './modules/modules/modules.module';
import { ReadingModule } from './modules/reading/reading.module';
import { LosModule } from './modules/los/los.module';
import { SubtopicModule } from './modules/subtopic/subtopic.module';
import { PracticequestionsModule } from './modules/practicequestions/practicequestions.module';
import { UploadModule } from './modules/upload/upload.module';
import { UploadService } from './modules/upload/upload.service';
import { ExamlevelquestionsModule } from './modules/examlevel/examlevelquestions/examlevelquestions.module';
import { MockexamModule } from './modules/mocklevel/mockexam/mockexam.module';
import { MockquestionsModule } from './modules/mocklevel/mockquestions/mockquestions.module';


@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    ResendModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (ConfigService: ConfigService) => ({
        apiKey: ConfigService.get<string>('RESEND_API_KEY'),
      })
    }),
    AuthModule,
    PrismaModule,
    ModulesModule,
    ReadingModule,
    LosModule,
    SubtopicModule,
    PracticequestionsModule,
    UploadModule,
    ExamlevelquestionsModule,
    MockexamModule,
    MockquestionsModule
  ],
  controllers: [AppController, CustomController],
  providers: [UploadService],
})
export class AppModule {}
