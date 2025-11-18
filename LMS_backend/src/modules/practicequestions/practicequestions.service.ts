import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { UploadService } from '../upload/upload.service';
import { CreatePracticeQuestionsDto } from './dto/createPracticeQuestions.dto';
import { MultipartFile } from '@fastify/multipart';

@Injectable()
export class PracticequestionsService {
    constructor(
        private prismaService: PrismaService,
        private uploadService: UploadService
    ){}

    async createPracticeQuestion(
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
    
            const practiceQuestion = await this.prismaService.practiceQuestions.create({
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
                data: practiceQuestion
            }
        } catch (error) {
            console.log(error);
            
            throw new InternalServerErrorException('Failed to create practice question',error)
            
        }
        

    }

    async getPracticeQuestions(){
        try {
            const practiceQuestions = await this.prismaService.practiceQuestions.findMany()
            return {
                success:true,
                message:"Practice Questions fetched successfully",
                data: practiceQuestions
            }
        } catch (error) {
            throw new InternalServerErrorException('Failed to fetch practice questions')
        }
    }
}
