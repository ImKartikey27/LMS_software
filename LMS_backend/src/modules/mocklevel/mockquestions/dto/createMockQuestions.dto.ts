import { IsArray, IsEnum, IsNotEmpty, IsString } from "class-validator";

export class CreateMockQuestionsDto {
    @IsNotEmpty()
    @IsString()
    question_txt: string;

    @IsNotEmpty()
    @IsString()
    option_A_txt: string;

    @IsNotEmpty()
    @IsString()
    option_B_txt: string;

    @IsNotEmpty()
    @IsString()
    option_C_txt: string;

    @IsNotEmpty()
    @IsString()
    option_D_txt: string;

    @IsNotEmpty()
    @IsArray()
    @IsString({ each: true })
    correct_option: string[];

    @IsNotEmpty()
    @IsString()
    explanation: string;

    @IsString()
    @IsNotEmpty()
    mock_exam_id: string

    @IsString()
    @IsNotEmpty()
    module_id: string
}