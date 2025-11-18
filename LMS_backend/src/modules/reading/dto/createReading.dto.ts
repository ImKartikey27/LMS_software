import { IsInt, IsNotEmpty, IsString, Min } from "class-validator"

export class CreateReadingDto{
    @IsString()
    @IsNotEmpty()
    reading_name: string;

    @IsInt()
    @Min(1)
    reading_rank: number

    @IsString()
    @IsNotEmpty()
    reading_img: string

    @IsString()
    @IsNotEmpty()
    moduleId: string

}