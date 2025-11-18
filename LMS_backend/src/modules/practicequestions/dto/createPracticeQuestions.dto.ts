import { IsArray, IsEnum, IsNotEmpty, IsString } from "class-validator";
import { Difficulty } from "src/common/difficulty.enum";

export class CreatePracticeQuestionsDto {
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
    @IsEnum(Difficulty, { message: 'Difficulty must be between LEVEL_1 to LEVEL_10' })
    difficulty: Difficulty;

    @IsNotEmpty()
    @IsArray()
    @IsString({ each: true })
    correct_option: string[];

    @IsNotEmpty()
    @IsString()
    explanation: string;

    @IsNotEmpty()
    @IsString()
    subtopicId: string;
}