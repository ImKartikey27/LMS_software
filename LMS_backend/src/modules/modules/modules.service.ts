import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { createDto } from './dto/create.dto';
import { MultipartFile } from '@fastify/multipart';
import { UploadService } from '../upload/upload.service';

@Injectable()
export class ModulesService {
    constructor (
        private uploadService: UploadService,
        private prismaService: PrismaService
    ){}

    //buisness logics
    async createModule(createDto: createDto
        , file: MultipartFile
    ){
        const {module_name, module_rank} = createDto
        if(!module_name || !module_rank || !file){
            throw new BadRequestException('All fields are required')
        }
        

        const img_key = await (await this.uploadService.uploadFile(file, 'MODULE_IMAGE')).key

        if(!img_key){
            throw new BadRequestException('File not found')
        }
        

        const result = await this.prismaService.modules.create({
            data:{
                module_name: module_name,
                module_rank: module_rank,
                module_img: img_key
            }
        })
        return {
            success: true,
            message: "Module created successfully",
            data: result
        }
    } 

    async getModules(){
        const modules = await this.prismaService.modules.findMany()
        if(!modules){
            throw new NotFoundException('No modules found')
        }
        return {
            success: true,
            message: "Modules Fetched successfully",
            data: modules
        }
    }

    async getModuleById(id: string){
        const module = await this.prismaService.modules.findUnique({
            where:{id}
        })
        if(!module){
            throw new NotFoundException('Module not found')
        }
        return {
            success: true,
            message: "Module Fetched successfully",
            data: module
        }
    }
}
