import { BadRequestException, Body, Controller, Get, Param, Post, Req } from '@nestjs/common';
import { SubtopicService } from './subtopic.service';
import type { FastifyRequest } from 'fastify';
import { MultipartFile } from '@fastify/multipart';

@Controller('subtopic')
export class SubtopicController {
    constructor(private subtopicService: SubtopicService){}

    @Post()
    async createSubtopic(@Req() req: FastifyRequest) {
        const fields: any = {};
        let pdfFile: MultipartFile | null = null;

        // Process all parts in one loop
        for await (const part of req.parts()) {
            if (part.type === 'file') {
                // Check if it's the PDF field
                if (part.fieldname === 'file') {
                    pdfFile = part;
                }
            } else if (part.type === 'field') {
                fields[part.fieldname] = part.value;
            }
        }

        // Validate file
        if (!pdfFile) {
            throw new BadRequestException('PDF file is required');
        }

        // Validate required fields
        if (!fields.subtopic_name || !fields.subtopic_rank || !fields.losId) {
            throw new BadRequestException('All fields are required: subtopic_name, subtopic_rank, losId');
        }

        // Create DTO
        const createSubTopicDto = {
            subtopic_name: fields.subtopic_name,
            subtopic_rank: parseInt(fields.subtopic_rank),
            losId: fields.losId
        };
        

        const result = await this.subtopicService.createSubTopic(createSubTopicDto, pdfFile)
        return result
    }

    @Get()
    async getSubtopics(){
        return this.subtopicService.getSubtopics()
    }

    @Get("los/:losId")
    async getSubtopicByLosId(@Param('losId') losId: string){
        return this.subtopicService.getSubtopicByLosId(losId)
    }

    @Post('notes')
    async getNotesBySubtopic(
        @Body() subtopicDto: {subTopicId: string} 
    ){
        const subTopicId = subtopicDto.subTopicId
        return this.subtopicService.getNotesBySubTopic(subTopicId)

    }
}
