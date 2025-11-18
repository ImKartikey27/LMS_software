import { Controller, Post, Body, Get } from '@nestjs/common';
import { MockexamService } from './mockexam.service';
import { CreateMockExamDto } from './dto/create.dto';

@Controller('mockexams')
export class MockexamController {
    constructor(private mockexamService: MockexamService){}
    @Post()
    async create(
        @Body() createMockExamDto: CreateMockExamDto
    ){
        const result = await this.mockexamService.createMockExam(createMockExamDto)
        return result
    }

    @Get()
    async getMockExams(){
        return this.mockexamService.getMockExams()
    }
}
