import { ConflictException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateReadingDto } from './dto/createReading.dto';

@Injectable()
export class ReadingService {
    constructor(
        private prismaService: PrismaService
    ){}

    async getReading(){
        const readings = await this.prismaService.readings.findMany()
        if(!readings){
            throw new NotFoundException('No readings found')
        }
        return {
            success: true,
            message: 'Readings fetched successfully',
            data: readings
        }
    }

    async createReading(createReadingDto: CreateReadingDto){
        const {
            reading_name,
            reading_rank,
            reading_img,
            moduleId
        } = createReadingDto
        
        const module = await this.prismaService.modules.findUnique({
            where: {id: moduleId}
        })
        if(!module){
            throw new NotFoundException('Module not found')
        }

        const existingReading = await this.prismaService.readings.findFirst({
            where:{
                moduleId,
                reading_rank
            }
        })
        if(existingReading){
            throw new ConflictException('Reading already exists')
        }

        const reading = await this.prismaService.readings.create({
            data: {
                reading_name, 
                reading_rank, 
                reading_img, 
                moduleId
            }
        })
        return {
            success: true,
            message: "Reading created successfully",
            data: reading
        }
    }

    async getReadingsByModuleId(moduleId: string){

        try {

            const readings = await this.prismaService.readings.findMany({
            where: {
                moduleId
            },
            orderBy: {reading_rank: 'asc'}
        })
        return{
            success: true,
            message: "Readings fetched successfully",
            data: readings
        }
            
        } catch (error) {

            throw new InternalServerErrorException('Failed to fetch readings')
            
        }

        
    }
}
