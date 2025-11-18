import { ConflictException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateSubTopicDto } from './dto/createSubTopic.dto';
import { UploadService } from '../upload/upload.service';

@Injectable()
export class SubtopicService {
  constructor(
    private prismaService: PrismaService,
    private uploadService: UploadService
  ) {}

  async createSubTopic(createSubTopicDto: CreateSubTopicDto,Pdffile:any) {
    try {
      const { subtopic_name, subtopic_rank,losId } =
        createSubTopicDto;

      const los = await this.prismaService.los.findUnique({
        where: {
          id: losId,
        }
      });
      if(!los){
        throw new NotFoundException('No Los present with this id')
      }

      const existingsubtopic = await this.prismaService.subTopic.findFirst({
        where:{
            losId,
            subtopic_rank
        }
      })
      if(existingsubtopic){
        throw new ConflictException('subtopic with this rank exists for this los')
      }

      

      const subtopic_notes_url = await this.uploadService.uploadFile(Pdffile, 'SUBTOPIC_NOTES')

      const subtopic = await this.prismaService.subTopic.create({
        data:{
            subtopic_name, 
            subtopic_rank, 
            notes_file_key : subtopic_notes_url.key,
            losId
        }
      })
      return {
        success: true,
        message: "Subtopic created successfully",
        data: subtopic
      }
    } catch (error) {

        if(error instanceof NotFoundException || error instanceof ConflictException){
            throw error
        }
        throw new InternalServerErrorException('Failed to create subtopic')
    }
  }

  async getSubtopics(){
    try {
      const subtopics = await this.prismaService.subTopic.findMany()
      return {
        success: true,
        message: "Subtopics fetched successfully",
        data: subtopics
      }
      
    } catch (error) {

        throw new InternalServerErrorException('Failed to fetch subtopics')
      
    }
  }

  async getNotesBySubTopic(subTopicId: string){

    const subtopic = await this.prismaService.subTopic.findUnique({
      where:{
        id: subTopicId
      }
    })
    
    if(!subtopic || !subtopic.notes_file_key){
      throw new NotFoundException('Subtopic not found')
    }

    const notes = await this.uploadService.getSignedUrl(subtopic.notes_file_key)

    return {
      success: true,
      message: "Notes fetched successfully",
      data: notes
    }

  }

  async getSubtopicByLosId(losId: string){
    try {
      const subtopics = await this.prismaService.subTopic.findMany({
        where:{
          losId
        }
      })
      return {
        success: true,
        message: "Subtopics fetched successfully",
        data: subtopics
      }
    } catch (error) {

        throw new InternalServerErrorException('Failed to fetch subtopics')
      
    }
  }
}
