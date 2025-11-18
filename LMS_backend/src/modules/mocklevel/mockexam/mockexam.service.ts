import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateMockExamDto } from './dto/create.dto';

@Injectable()
export class MockexamService {
    constructor(private prismaService: PrismaService){}

    async createMockExam(createMockExamDto: CreateMockExamDto){
        const {mock_exam_name, paper , max_time_sec} = createMockExamDto;
        const mockexam = await this.prismaService.mockExam.create({
            data: {
                mock_exam_name,
                paper,
                max_time_sec
            }
        })
        return {
            success: true,
            message: "Mockexam created successfully",
            data: mockexam
        }

    }

    async getMockExams(){
        try {
            const mockexams = await this.prismaService.mockExam.findMany()
            return {
                success: true,
                message: "Mockexams fetched successfully",
                data: mockexams
            } 
        } catch (error) {
            throw new InternalServerErrorException('Failed to fetch mockexams') 
        }
    }
}
