import { BadRequestException, ForbiddenException, Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { LoginDto } from "./dto/login.dto";
import { RegisterDto } from "./dto/register.dto";
import { JwtService } from "@nestjs/jwt";
import * as bcrypt from 'bcrypt';
import { PrismaService } from "src/prisma/prisma.service";
import { ConfigService } from "@nestjs/config";
import { Role } from "@prisma/client";
import {ResendService } from "nestjs-resend";



@Injectable()
export class AuthService {

    constructor(
        private jwtService: JwtService,
        private prismaService: PrismaService,
        private configService: ConfigService,
        private resendService: ResendService
    ){}

    async sendVerificationEmail(email: string, otp: string){
        const fromEmail = this.configService.getOrThrow<string>('RESEND_FROM_EMAIL')
        try {
            const result = await this.resendService.emails.send({
                from: fromEmail,
                to: email,
                subject: "Verify your email",
                html: `<p>Use this otp to verify your email <b>${otp}</b></p>`
            })
            
            return {
                success: true,
                message: "Email sent successfully",
                data: result
            }
        } catch (error) {
            console.log("faced error", error);
            throw new BadRequestException("Failed to send verification email");
            
            
        }
    }
    async hashPassword(password: string){
        if(!password){
            throw new Error('Password is required')
        }
        const salt = await bcrypt.genSalt()
        return bcrypt.hash(password, salt)
    }

    generateOtp(){
        const otp = Math.floor(100000 + Math.random() * 900000);
        return otp
    }

        //rename this function to sendOtpMail and store otp to database
    async SaveAndSendOtp(email: string): Promise<void>{

        const user = await this.prismaService.user.findUnique({
            where: {email}
        })
        if(!user){
            throw new NotFoundException('User not found')
        }
        //generate the otp
        const otp = this.generateOtp().toString()
        //send the otp to the user 
        //update the otp in the database
        await this.sendVerificationEmail(email, otp)
        const user_otp_table = await this.prismaService.emailVerification.findUnique({
            where: {userId: user.id}
        })
        if(!user_otp_table){
            await this.prismaService.emailVerification.create({
                data: {
                    userId: user.id,
                    otp: otp,
                    email: email,
                    expiresAt: new Date(Date.now()+ 10*60*1000)
                }
            })
        }else{
            //update the otp for the user and the expiry 
            await this.prismaService.emailVerification.update({
                where: {userId: user.id},
                data: {
                    otp: otp,
                    expiresAt: new Date(Date.now()+ 10*60*1000)
                }
            })
        }
    }


    async comparePassword(password:string, hashedPassword:string){
        if(!password || !hashedPassword){
            throw new BadRequestException('Password is required')
        }
        return await bcrypt.compare(password, hashedPassword)
    }

    async generateToken(userId: string, email: string, role: string){
        const payload = {
            sub: userId, 
            email,
            role
        }
        const [accessToken, refreshToken] = await Promise.all([
            this.jwtService.signAsync(payload, {
                secret: this.configService.get<string>('JWT_ACCESS_SECRET'),
                expiresIn:"1h"
            }),
            this.jwtService.signAsync(payload, {
                secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
                expiresIn:"7d"
            })
        ])

        return {
            accessToken,
            refreshToken
        }

    }

    async refreshToken(refreshToken: string){
                
        if(!refreshToken){
            throw new UnauthorizedException("Refresh token is required")
        }
        try {
            
            const payload = await this.jwtService.verifyAsync(refreshToken,{
                secret: this.configService.get<string>('JWT_REFRESH_SECRET')
            })
            
            const user = await this.prismaService.user.findUnique({
                where: {email: payload.email}
            })

            if(!user){
                throw new UnauthorizedException("User not found")
            }

            if(user.refreshToken !== refreshToken){
                throw new UnauthorizedException("Invalid refresh token")
            }

            const tokens = await this.generateToken(user.id, user.email, user.role)

            await this.prismaService.user.update({
                where:{id: user.id},
                data:{
                    refreshToken: tokens.refreshToken
                }
            })

            return {
                accessToken: tokens.accessToken,
                refreshToken: tokens.refreshToken
            }
            
        } catch (error) {

            throw new UnauthorizedException("Invalid refresh token")
            
        }
    }

    async login(loginDto: LoginDto){
        const {email, password} = loginDto
        if(!email || !password){
            throw new BadRequestException('email and password is required')
        }
        //add logic to check email in db and then compare password
        const user = await this.prismaService.user.findUnique({
            where: {email}
        })
        
        if(!user){
            throw new NotFoundException('User not found')
        }
        const isPasswordMatch = await this.comparePassword(password,user.password)
        if(!isPasswordMatch){
            throw new UnauthorizedException('Password is incorrect')
        }
        if(!user.emailVerified){
            throw new ForbiddenException('Email is not verified')
        }

        const {accessToken, refreshToken} = await this.generateToken(user.id, user.email, user.role)

        //store refresh token in database
        await this.prismaService.user.update({
            where: {email},
            data: {refreshToken}
        })
        
        return {
            accessToken,
            refreshToken
        }
    }

    async register(registerDto: RegisterDto){
        const {email, password, role} = registerDto
        if(!email || !password){
            throw new BadRequestException("All field are required")
        }
        let user;
        //check if email already exists
        user = await this.prismaService.user.findUnique({
            where: {email}
        })
        if(user){
            throw new BadRequestException("User already exists")
        }
        const hashedPassword = await this.hashPassword(password)
        try {

            user = await this.prismaService.user.create({
            data:{
                email, 
                password: hashedPassword,
                role: role as Role
            }
        })

        //now save and send a otp
        await this.SaveAndSendOtp(email)


            
        } catch (error: any) {

            if(error.code === "P2002"){
                throw new BadRequestException("Email already exists")
            }
            throw error 
        }

        return "User created successfully, Verification OTP Sent to your email"
        
    }

    async verifyemail(email: string, otp: string){
        const user = await this.prismaService.user.findUnique({
            where: {email}
        })
        if(!user){
            throw new NotFoundException('User not found')
        }
        const userId = user.id
        if(user.emailVerified === true){
            throw new BadRequestException('Email already verified')
        }
        const verification = await this.prismaService.emailVerification.findUnique({
            where: {userId: user.id}
        })

        if(!verification){
            throw new NotFoundException('No Active OTPs Found')
        }

        if(verification.otp !== otp){
            throw new UnauthorizedException('Invalid OTP')
        }

        if(verification.expiresAt< new Date()){
            throw new UnauthorizedException('OTP Expired')
        }

        await this.prismaService.user.update({
            where: {email},
            data: {
                emailVerified: true
            }
        })
        await this.prismaService.emailVerification.delete({
            where: {userId: userId}
        })
        return {
            message: "Email verified successfully",
            success: true
        }
    }

    async forgetPassword(email: string){
        const user = await this.prismaService.user.findUnique({
            where: {email}
        })
        if(!user){
            throw new NotFoundException('User not found');   
        }

        if(user.emailVerified === false){
            throw new BadRequestException('Email not verified')
        }

        await this.SaveAndSendOtp(email)

        return {
            message: "Otp sent successfully",
            success: true
        }

    }

    async resetPassword(email: string, password: string){
        const user = await this.prismaService.user.findUnique({
            where: {email}
        })
        if(!user){
            throw new NotFoundException('User not found')
        }

        if(user.forgetPass === false){
            throw new BadRequestException('Password reset is not active')
        }

        if(!user.forgetPassExpiry){
            throw new BadRequestException('Password reset is not active')
        }
        
        if(user.forgetPassExpiry < new Date()){
            throw new BadRequestException('Password reset window is expired')
        }

        const hashedPassword = await this.hashPassword(password)

        await this.prismaService.user.update({
            where: {email},
            data: {
                password: hashedPassword,
                forgetPass: false,
                forgetPassExpiry: null
            }
        })

        return {
            message: "Password reset successfully",
            success: true
        }
    }

    //this is the one which is used to change the password
    async verifyOtp(email: string, otp: string){
        const user = await this.prismaService.user.findUnique({
            where: {email}
        })
        if(!user){
            throw new NotFoundException('User not found')
        }

        const verification = await this.prismaService.emailVerification.findUnique({
            where:{userId: user.id}
        })

        if(!verification){
            throw new NotFoundException('No Active OTPs Found')
        }

        if(verification.otp !== otp){
            throw new UnauthorizedException('Invalid OTP')
        }

        if(verification.expiresAt< new Date()){
            throw new UnauthorizedException('OTP Expired')
        }

        
        await this.prismaService.user.update({
            where: {email},
            data: {
                forgetPass : true,
                forgetPassExpiry: new Date(Date.now() + 10*60*1000)
            }
        })
        await this.prismaService.emailVerification.delete({
            where: {userId: user.id}
        })

        return {
            message: "OTP verified successfully",
            success: true
        }
    }


    async logout(logoutDto: {email: string}){
        const {email} = logoutDto
        
        await this.prismaService.user.update({
            where: {email: email},
            data: {
                refreshToken: null
            }
        })
        return {
            success: true,
            message: "Logout successful"
        }
    }


}