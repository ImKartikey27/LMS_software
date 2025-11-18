import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import {ExtractJwt , Strategy} from 'passport-jwt'
import { ConfigService } from "@nestjs/config";
import { PrismaService } from "src/prisma/prisma.service";
import {FastifyRequest} from 'fastify'

export interface JwtPayload{
    sub: string;
    email: string;
    role: string
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt'){
    constructor(
        private prismaService: PrismaService,
        private configService: ConfigService
    ){
        super({
            jwtFromRequest: ExtractJwt.fromExtractors([
                ExtractJwt.fromAuthHeaderAsBearerToken(),
                (request: FastifyRequest) => {
                    return request.cookies?.accessToken
                }
            ]),
            ignoreExpiration: false,
            secretOrKey: configService.get<string>('JWT_ACCESS_SECRET')
        })
    }

    async validate(payload: JwtPayload){
        const user = await this.prismaService.user.findUnique({
            where: {
                id: payload.sub
            },
            select: {
                id: true,
                email: true,
                role: true,
                emailVerified: true,
            }
        })
        if(!user){
            throw new UnauthorizedException('User not found')
        }
        if(!user.emailVerified){
            throw new UnauthorizedException('Email is not verified')
        }
        return {
            userId: user.id,
            email: user.email,
            role: user.role
        }
    }
}