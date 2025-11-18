import { IsInt, IsNotEmpty, IsString } from "class-validator";

export class CreateSubTopicDto{
    @IsString()
    @IsNotEmpty()
    subtopic_name: string

    @IsInt()
    @IsNotEmpty()
    subtopic_rank: number

    @IsString()
    @IsNotEmpty()
    losId: string
}