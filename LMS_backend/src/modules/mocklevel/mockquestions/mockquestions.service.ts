import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { UploadService } from 'src/modules/upload/upload.service';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateMockQuestionsDto } from './dto/createMockQuestions.dto';
import { MultipartFile } from '@fastify/multipart';

@Injectable()
export class MockquestionsService {
  constructor(
    private prismaService: PrismaService,
    private uploadService: UploadService,
  ) {}

  async createMockQuestion(
    createDto: CreateMockQuestionsDto,
    files: Record<string, MultipartFile>,
  ) {
    try {
      let question_img: string[] = [];
      if (files.question_img) {
        const result = await this.uploadService.uploadFile(
          files.question_img,
          'QUESTION_IMAGE',
        );
        question_img = [result.key];
      }
      const option_A_img_key = files.option_A_img
        ? (
            await this.uploadService.uploadFile(
              files.option_A_img,
              'OPTION_IMAGE',
            )
          ).key
        : null;

      const option_B_img_key = files.option_B_img
        ? (
            await this.uploadService.uploadFile(
              files.option_B_img,
              'OPTION_IMAGE',
            )
          ).key
        : null;

      const option_C_img_key = files.option_C_img
        ? (
            await this.uploadService.uploadFile(
              files.option_C_img,
              'OPTION_IMAGE',
            )
          ).key
        : null;

      const option_D_img_key = files.option_D_img
        ? (
            await this.uploadService.uploadFile(
              files.option_D_img,
              'OPTION_IMAGE',
            )
          ).key
        : null;

      const mockQuestion =
        await this.prismaService.mockQuestions.create({
          data: {
            question: {
              question_txt: createDto.question_txt,
              question_img_key: question_img,
            },
            options: {
              option_A_txt: createDto.option_A_txt,
              option_B_txt: createDto.option_B_txt,
              option_C_txt: createDto.option_C_txt,
              option_D_txt: createDto.option_D_txt,
              option_A_img_key,
              option_B_img_key,
              option_C_img_key,
              option_D_img_key,
            },
            mockExamId: createDto.mock_exam_id,
            moduleId: createDto.module_id,
            correct_option: createDto.correct_option,
            explanation: createDto.explanation,
          },
        });

      return {
        success: true,
        message: 'Mock Question created successfully',
        data: mockQuestion,
      };
    } catch (error) {
      console.log(error);

      throw new InternalServerErrorException(
        'Failed to create practice question',
        error,
      );
    }
  }

  async getMockQuestions(){
    try {

        const mockQuestions = await this.prismaService.mockQuestions.findMany()
        return {
            success: true,
            message: "Mock Questions fetched successfully",
            data: mockQuestions
        }
        
    } catch (error) {

        throw new InternalServerErrorException('Failed to fetch mock questions')
        
    }
  }
}
