import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ReadingService } from './reading.service';
import { CreateReadingDto } from './dto/createReading.dto';

@Controller('reading')
export class ReadingController {

    constructor(private readingService: ReadingService){}
    @Get()
    async getReading(){
        const result = this.readingService.getReading()
        return result
    }

    @Post()
    async createReading(
        @Body() createReadingDto: CreateReadingDto){

        const result = this.readingService.createReading(createReadingDto)
        return result
        
    }

    @Get('/module/:moduleId')

    async getReadingByModuleId(@Param('moduleId') moduleId: string){

        const result = await this.readingService.getReadingsByModuleId(moduleId)
        return result

    }
}
