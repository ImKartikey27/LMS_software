import { IsEnum, IsInt, IsNotEmpty, IsString } from "class-validator"
import { Paper } from "src/common/mockExamPaper.enum"

export class CreateMockExamDto{

    @IsString()
    @IsNotEmpty()
    mock_exam_name: string

    @IsEnum(Paper, {message: 'Paper must be either PAPER_1 or PAPER_2'})
    paper: Paper

    @IsInt()
    @IsNotEmpty()
    max_time_sec: number
}