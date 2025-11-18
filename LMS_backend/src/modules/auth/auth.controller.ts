
import { Controller,Body, Get,Res, Req, Post, BadGatewayException, BadRequestException, UseGuards } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import type { FastifyRequest, FastifyReply } from 'fastify';
import { ConfigService } from '@nestjs/config';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { CurrentUser } from './decorators/current-user.decorator';
import type { CurrentUserType } from './decorators/current-user.decorator';

@Controller('auth')
export class AuthController {

    constructor(private authService: AuthService){}

    @Post('login')
    async login(
        @Body() loginDto: LoginDto,
        @Res({passthrough: true}) reply: FastifyReply 
        
    ){
        const result = await this.authService.login(loginDto)
        reply.setCookie('accessToken',result.accessToken,{
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
            path: '/',
            maxAge: 60 * 60
        })
        reply.setCookie('refreshToken', result.refreshToken,{
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
            path: '/',
            maxAge: 7 * 24 * 60 * 60
        })
        
        return {
            message: "Login successful",
            success: true
        }
    }

    @Post('register')

    async register (
        @Body() registerDto: RegisterDto,
        @Res() reply: FastifyReply
    ){

        const result = await this.authService.register(registerDto)
        reply
            .code(201)
            .send(result)

    }

    @Post('verify-email')
    async verifyEmail(
        @Body() requestBody: {email: string , otp: string}
    ){
        const {email,otp} = requestBody
        if(!email || !otp){
            throw new BadRequestException('email and otp is required')
        }
        const result = await this.authService.verifyemail(email,otp)
        return result
    }

    @Post('resend-otp')
    async resendOtp(
        @Body() requestBody: {email:string}
    ){
        const {email} = requestBody
        if(!email){
            throw new BadRequestException('email is required')
        }
        await this.authService.SaveAndSendOtp(email)
        return {
            message: "Otp sent successfully",
            success: true
        }
    }

    @Post('forget-password')
    async forgetPassword(
        @Body() requestBody: {email: string}
    ){
        const {email} = requestBody
        if(!email){
            throw new BadRequestException('email is required')
        }
        const result = await this.authService.forgetPassword(email)
        return result
    }


    @Post('forget-password/verify-otp')
    async verifyOtp(
        @Body() requestBody: {email:string, otp: string}
    ){
        const {email,otp} = requestBody
        if(!email || !otp){
            throw new BadRequestException('email and otp is required')
        }
        const result = await this.authService.verifyOtp(email,otp)
        return result
    }

    @Post('forget-password/new-password')
    async newPassword(
        @Body() requestBody: {email:string,password: string}
    ){
        const {email,password} = requestBody
        if(!email || !password){
            throw new BadGatewayException('email and password is required')
        }
        const result = await this.authService.resetPassword(email, password)
        return result
    }

    @Post('refresh')

    async refresh(
        @Req() request: FastifyRequest,
        @Res({passthrough: true}) reply: FastifyReply,
    ){
        const refreshToken = request.cookies?.refreshToken
        if(!refreshToken){
            throw new BadRequestException('Refresh token is required')
        }
        const result = await this.authService.refreshToken(refreshToken)
        reply.setCookie('accessToken',result.accessToken,{
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
            path: '/',
            maxAge: 60 * 60
        })
        reply.setCookie('refreshToken', result.refreshToken,{
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
            path: '/',
            maxAge: 7 * 24 * 60 * 60
        })
        return{
            message: "Refreshed tokens successfully",
            success: true
        }
    }

    @UseGuards(JwtAuthGuard)
    @Post('logout')
    async logout(
        @CurrentUser() user:CurrentUserType,
        @Res({passthrough: true}) reply: FastifyReply
    ){
        const result =await this.authService.logout({email: user.email})

        reply.clearCookie('accessToken',{
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
            path: '/'
        })
        reply.clearCookie('refreshToken',{
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
            path: '/'
        })
        return result   
    }
}
