import { IsInt, IsNotEmpty, IsString, Min } from "class-validator";

export class CreateLosDto{
    @IsString()
    @IsNotEmpty()
    los_name: string

    @IsInt()
    @Min(1)
    @IsNotEmpty()
    los_rank: number

    @IsString()
    @IsNotEmpty()
    readingId: string

}