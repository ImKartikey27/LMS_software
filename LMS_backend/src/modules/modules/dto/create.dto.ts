import { IsInt, IsNotEmpty, IsString, Min } from "class-validator"

export class createDto{
    @IsString()
    @IsNotEmpty()
    module_name: string;

    @IsInt()
    @Min(1)
    @IsNotEmpty()
    module_rank: number
}