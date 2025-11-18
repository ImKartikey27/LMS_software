import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreatePracticeQuestionsDto } from 'src/modules/practicequestions/dto/createPracticeQuestions.dto';
import { UploadService } from 'src/modules/upload/upload.service';
import { PrismaService } from 'src/prisma/prisma.service';
import { MultipartFile } from '@fastify/multipart';

@Injectable()
export class ExamlevelquestionsService {
    constructor(
        private prismaService: PrismaService,
        private uploadService: UploadService
    ){}

    async createExamLevelQuestion(
        createDto: CreatePracticeQuestionsDto,
        files: Record<string, MultipartFile>
    ){
        try {
            let question_img: string[] = []
            if(files.question_img){
                const result = await this.uploadService.uploadFile(files.question_img, 'QUESTION_IMAGE')
                question_img = [result.key]
            }
            const option_A_img_key = files.option_A_img ? (await this.uploadService.uploadFile(files.option_A_img,'OPTION_IMAGE')).key : null
    
            const option_B_img_key = files.option_B_img ? (await this.uploadService.uploadFile(files.option_B_img,'OPTION_IMAGE')).key : null
    
            const option_C_img_key = files.option_C_img ? (await this.uploadService.uploadFile(files.option_C_img,'OPTION_IMAGE')).key : null
    
            const option_D_img_key = files.option_D_img ? (await this.uploadService.uploadFile(files.option_D_img,'OPTION_IMAGE')).key : null
    
            const examLevelQuestion = await this.prismaService.examLevelQuestions.create({
                data:{
                    question:{
                        question_txt: createDto.question_txt,
                        question_img_key: question_img
                    },
                    options:{
                        option_A_txt: createDto.option_A_txt,
                        option_B_txt: createDto.option_B_txt,
                        option_C_txt: createDto.option_C_txt,
                        option_D_txt: createDto.option_D_txt,
                        option_A_img_key,
                        option_B_img_key,
                        option_C_img_key,
                        option_D_img_key
                    },
                    difficulty: createDto.difficulty,
                    correct_option: createDto.correct_option,
                    explanation: createDto.explanation,
                    subTopicId: createDto.subtopicId
                }
            })
    
    
            return{
                success: true,
                message: "Practice Question created successfully",
                data: examLevelQuestion
            }
        } catch (error) {
            console.log(error);
            
            throw new InternalServerErrorException('Failed to create practice question',error)
            
        }
        

    }
}
