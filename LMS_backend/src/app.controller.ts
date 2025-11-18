import { Controller, Get, Post, Req, Res } from '@nestjs/common';
import type { FastifyRequest, FastifyReply } from 'fastify';

@Controller()
export class AppController {
  constructor() {}

  @Get()
  getHello(): string {
    return 'Hello World!';
  }
}
@Controller()
export class CustomController {
  @Get('custom')
  customHandler(@Req() req: FastifyRequest, @Res() res: FastifyReply) {
    res.status(200).send({ message: 'Custom Fastify response' });
  }
}


