import { Controller, Req, Post, BadRequestException} from '@nestjs/common';
import type {FastifyRequest} from 'fastify'
import { UploadService } from './upload.service';

@Controller('upload')
export class UploadController {

    constructor(private uploadService: UploadService){}

    @Post('test-pdf')
    async testPdf(@Req() req: FastifyRequest){
        try {
            const data = await req.file()
            const result = await this.uploadService.uploadFile(data, 'SUBTOPIC_NOTES')
            return result
            

        } catch (error) {
            throw new BadRequestException(error)
        }
    }

}
