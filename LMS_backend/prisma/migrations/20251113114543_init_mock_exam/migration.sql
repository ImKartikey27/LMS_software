-- CreateEnum
CREATE TYPE "Paper" AS ENUM ('Paper_1', 'Paper_2');

-- CreateTable
CREATE TABLE "MockExam" (
    "id" TEXT NOT NULL,
    "mock_exam_name" TEXT NOT NULL,
    "paper" "Paper" NOT NULL,
    "max_time_sec" INTEGER NOT NULL,

    CONSTRAINT "MockExam_pkey" PRIMARY KEY ("id")
);
