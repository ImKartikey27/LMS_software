import { BadRequestException, Body, Controller, Get, Param, Post, Req } from '@nestjs/common';
import { createDto } from './dto/create.dto';
import { ModulesService } from './modules.service';
import type { FastifyRequest } from 'fastify';

@Controller('modules')
export class ModulesController {
  constructor(private moduleService: ModulesService) {}

  @Post()
  async createModule(@Req() req: FastifyRequest) {
    try {
      const parts = req.parts({ limits: { fileSize: 10 * 1024 * 1024 } }); // 10MB limit
      
      const fields: any = {};
      let fileData: any = null;

      for await (const part of parts) {
        if (part.type === 'file' && part.fieldname === 'module_img') {
          const buffer = await part.toBuffer();
          fileData = {
            ...part,
            file: buffer,
            toBuffer: async () => buffer
          };
        } else if (part.type === 'field') {
          fields[part.fieldname] = part.value;
        }
      }

      if (!fileData) {
        throw new BadRequestException('File not found');
      }

      if (!fields.module_name || !fields.module_rank) {
        throw new BadRequestException('All fields are required');
      }

      const createDto: createDto = {
        module_name: fields.module_name,
        module_rank: parseInt(fields.module_rank)
      };

      return await this.moduleService.createModule(createDto, fileData);
    } catch (error) {
      console.error('Error in createModule:', error);
      throw error;
    }
  }

  @Get()
  async getModules() {
    const result = await this.moduleService.getModules();
    return result;
  }

  @Get(':id')
  async getModuleById(@Param('id') id: string) {
    return await this.moduleService.getModuleById(id);
  }
}
