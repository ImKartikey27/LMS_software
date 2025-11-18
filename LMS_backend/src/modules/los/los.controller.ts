import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { LosService } from './los.service';
import { CreateLosDto } from './dto/createLos.dto';

@Controller('los')
export class LosController {
    constructor(private losService: LosService){}

    @Post()
    async createLos(
        @Body() createLosDto: CreateLosDto
    ){
        const result = await this.losService.createLos(createLosDto)
        return result

    }

    @Get()
    async getLos(){
        const result = await this.losService.getLos()
        return result
    }

    @Get('reading/:readingId')
    async getLosByReadingId(@Param('readingId') readingId: string){
        const result = await this.losService.getLosByReadingId(readingId)
        return result
    }
}
