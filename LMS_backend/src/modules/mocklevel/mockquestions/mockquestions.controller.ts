import { BadRequestException, Controller, Get, Post, Req } from '@nestjs/common';
import { MockquestionsService } from './mockquestions.service';
import type { FastifyRequest } from 'fastify';

@Controller('mockquestions')
export class MockquestionsController {
  constructor(private mockquestionsService: MockquestionsService) {}

  @Post()
  async createMockQuestions(@Req() req: FastifyRequest) {
    try {
      const parts = req.parts({ limits: { fileSize: 10 * 1024 * 1024 } }); // 10MB per file
      
      const fields: Record<string, string> = {};
      const files: Record<string, any> = {};

      // Process all parts and buffer files immediately
      for await (const part of parts) {
        if (part.type === 'file') {
          // Buffer each file immediately
          const buffer = await part.toBuffer();
          files[part.fieldname] = {
            ...part,
            file: buffer,
            toBuffer: async () => buffer
          };
        } else if (part.type === 'field') {
          fields[part.fieldname] = part.value as string;
        }
      }

      // Validate required text fields
      if (
        !fields.question_txt ||
        !fields.option_A_txt ||
        !fields.option_B_txt ||
        !fields.option_C_txt ||
        !fields.option_D_txt ||
        !fields.mock_exam_id ||
        !fields.module_id ||
        !fields.explanation ||
        !fields.correct_option
      ) {
        throw new BadRequestException('Missing required fields');
      }

      // Parse correct_option as array
      const correctOptions = JSON.parse(fields.correct_option);

      // Create DTO
      const createDto = {
        question_txt: fields.question_txt,
        option_A_txt: fields.option_A_txt,
        option_B_txt: fields.option_B_txt,
        option_C_txt: fields.option_C_txt,
        option_D_txt: fields.option_D_txt,
        mock_exam_id: fields.mock_exam_id,
        module_id: fields.module_id,
        explanation: fields.explanation,
        correct_option: correctOptions,
      };

      return this.mockquestionsService.createMockQuestion(createDto, files);
    } catch (error) {
      console.error('Error in createMockQuestions:', error);
      throw error;
    }
  }

  @Get()
  async getMockQuestions(){
    return this.mockquestionsService.getMockQuestions()
  }
}
