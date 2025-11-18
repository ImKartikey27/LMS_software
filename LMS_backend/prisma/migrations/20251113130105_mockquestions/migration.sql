/*
  Warnings:

  - You are about to drop the `MockExam` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "public"."MockExam";

-- CreateTable
CREATE TABLE "mock_exam" (
    "id" TEXT NOT NULL,
    "mock_exam_name" TEXT NOT NULL,
    "paper" "Paper" NOT NULL,
    "max_time_sec" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "mock_exam_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "mock_questions" (
    "id" TEXT NOT NULL,
    "question" JSONB NOT NULL,
    "options" JSONB NOT NULL,
    "correct_option" TEXT[],
    "explanation" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "mockExamId" TEXT NOT NULL,
    "moduleId" TEXT NOT NULL,

    CONSTRAINT "mock_questions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "mock_questions_mockExamId_idx" ON "mock_questions"("mockExamId");

-- CreateIndex
CREATE INDEX "mock_questions_moduleId_idx" ON "mock_questions"("moduleId");

-- AddForeignKey
ALTER TABLE "mock_questions" ADD CONSTRAINT "mock_questions_mockExamId_fkey" FOREIGN KEY ("mockExamId") REFERENCES "mock_exam"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mock_questions" ADD CONSTRAINT "mock_questions_moduleId_fkey" FOREIGN KEY ("moduleId") REFERENCES "modules"("id") ON DELETE CASCADE ON UPDATE CASCADE;
