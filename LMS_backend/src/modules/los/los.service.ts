import { ConflictException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateLosDto } from './dto/createLos.dto';

@Injectable()
export class LosService {
    constructor(private prismaService: PrismaService){}
    

    async createLos(createLosDto: CreateLosDto){
        const {los_name, los_rank, readingId} = createLosDto;

        try {

            const reading = await this.prismaService.readings.findUnique({
                where:{id: readingId}
            })
            
            if(!reading){
                throw new NotFoundException('Reading With this id not found')
            }

            const existinglos = await this.prismaService.los.findFirst({
                where: {
                    readingId,
                    los_rank
                }
            })
            if(existinglos){
                throw new ConflictException('Los already exists')
            }


            const los = await this.prismaService.los.create({
                data:{
                    los_name, 
                    los_rank,
                    readingId
                }
            })
            return {
                success: true,
                message: "Los created successfully",
                data: los
            }
            
        } catch (error) {

            if(error instanceof NotFoundException || error instanceof ConflictException){
                throw error
            }

            throw new InternalServerErrorException('Failed to create los')
            
        }
    }

    async getLos(){
        try {

            const los = await this.prismaService.los.findMany()
            return {
                success: true,
                message: "Los fetched successfully",
                data: los
            }
            
        } catch (error) {

            throw new InternalServerErrorException('Failed to fetch los')
            
        }
    }

    async getLosByReadingId(readingId: string){
        try {

            const los= await this.prismaService.los.findMany({
                where:{
                    readingId
                },
                orderBy:{
                    los_rank: 'asc'
                },
                include: {
                    subtopic: {
                        orderBy: {
                            subtopic_rank: 'asc'
                        }
                    }
                }
            })
            return {
                success: true,
                message: "Los fetched successfully",
                data: los
            }
            
        } catch (error) {

            throw new InternalServerErrorException('Failed to fetch los')
            
        }
    }
}
