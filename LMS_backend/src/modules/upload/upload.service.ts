import { BadGatewayException, BadRequestException, Injectable } from '@nestjs/common';
import { UPLOAD_CONFIG } from './config/upload.config';
import * as path from 'path';
import { v4 as uuidv4 } from 'uuid';
import { ConfigService } from '@nestjs/config';
import { GetObjectCommand, PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

@Injectable()
export class UploadService {

    private s3Client : S3Client;
    private bucketName: string 

    constructor(private configService: ConfigService){

        const region = this.configService.get<string>('S3_REGION')
        const accessKeyId = this.configService.get<string>('S3_ACCESS_KEY')
        const secretAccessKey = this.configService.get<string>('S3_SECRET_ACCESS_KEY')
        const bucketName = this.configService.get<string>('S3_BUCKET_NAME')

        if(!region || !accessKeyId || !secretAccessKey || !bucketName){
            throw new Error('AWS credentials not found')
        }
        this.s3Client = new S3Client({
            region: region,
            credentials: {
                accessKeyId: accessKeyId,
                secretAccessKey: secretAccessKey
            }
        })
        this.bucketName = bucketName
    }


    async uploadFile(file:any, useCase: keyof typeof UPLOAD_CONFIG.USE_CASES){
        try {

            if(!file){
                throw new BadGatewayException('File not found')
            }

            const useCaseConfig = UPLOAD_CONFIG.USE_CASES[useCase]
            const fileTypeConfig = UPLOAD_CONFIG.FILE_TYPES[useCaseConfig.type]

            if(!fileTypeConfig.mimeTypes.includes(file.mimetype)){
                throw new BadRequestException('Invalid file type')
            }

            const maxSize = fileTypeConfig.maxSize

            //convert file to buffer
            const buffer = await file.toBuffer()
        
            
            
            if(buffer.byteLength > maxSize){
                throw new BadRequestException('File size exceeds limit')
            }

            //generate unique filename
            const fileExt = path.extname(file.filename)
            const fileName = `${uuidv4()}${fileExt}`;
            const fileKey = `${useCaseConfig.folder}/${fileName}`

            //upload to s3
            const uploadParams = {
                Bucket: this.bucketName,
                Key: fileKey,
                Body: buffer,
                ContentType: file.mimetype,
            }

            await this.s3Client.send(new PutObjectCommand(uploadParams));
            const region = this.configService.get<string>('S3_REGION')

            const fileUrl = `https://${this.bucketName}.s3.${region}.amazonaws.com/${fileKey}`;

            return{
                url: fileUrl,
                key: fileKey,
                fileName: file.filename,
                mimetype: file.mimetype,
                size: buffer.byteLength
            }
            
        } catch (error) {

            if(error instanceof BadRequestException){
                throw error
            }
            throw new BadGatewayException('Failed to upload file')
            
        }
    }

    async getSignedUrl(fileKey: string){
        try {
            const command = new GetObjectCommand({
                Bucket: this.bucketName,
                Key: fileKey
            })
            const signedUrl = await getSignedUrl(this.s3Client,command, {expiresIn: 60})
            return signedUrl
            
        } catch (error) {
            if(error instanceof BadRequestException){
                throw error
            }
            throw new BadGatewayException('Failed to get signed url')
        }
    }
}
