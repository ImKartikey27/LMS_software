-- CreateTable
CREATE TABLE "exam_level_questions" (
    "id" TEXT NOT NULL,
    "question" JSONB NOT NULL,
    "options" JSONB NOT NULL,
    "difficulty" "Difficulty" NOT NULL DEFAULT 'LEVEL_1',
    "correct_option" TEXT[],
    "explanation" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "subTopicId" TEXT NOT NULL,

    CONSTRAINT "exam_level_questions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "exam_level_questions_subTopicId_idx" ON "exam_level_questions"("subTopicId");

-- AddForeignKey
ALTER TABLE "exam_level_questions" ADD CONSTRAINT "exam_level_questions_subTopicId_fkey" FOREIGN KEY ("subTopicId") REFERENCES "subtopics"("id") ON DELETE CASCADE ON UPDATE CASCADE;
