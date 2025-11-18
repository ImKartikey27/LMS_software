import { BadRequestException, Controller, Get, Post, Req } from '@nestjs/common';
import { PracticequestionsService } from './practicequestions.service';
import type { FastifyRequest } from 'fastify';
import { Difficulty } from 'src/common/difficulty.enum';

@Controller('practicequestions')
export class PracticequestionsController {
    constructor(
        private practicequestionsService: PracticequestionsService
    ){}
    
    @Post()
    async createPracticeQuestions(@Req() req: FastifyRequest) {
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
            if (!fields.question_txt || !fields.option_A_txt || !fields.option_B_txt || 
                !fields.option_C_txt || !fields.option_D_txt || !fields.subtopicId || 
                !fields.explanation || !fields.correct_option) {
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
                subtopicId: fields.subtopicId,
                explanation: fields.explanation,
                correct_option: correctOptions,
                difficulty: fields.difficulty as Difficulty
            };
            
            return this.practicequestionsService.createPracticeQuestion(createDto, files);
        } catch (error) {
            console.error('Error in createPracticeQuestions:', error);
            throw error;
        }
    }

    @Get()
    async getPracticeQuestions(){
        return this.practicequestionsService.getPracticeQuestions()
    }
}
