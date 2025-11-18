-- CreateEnum
CREATE TYPE "Difficulty" AS ENUM ('LEVEL_1', 'LEVEL_2', 'LEVEL_3', 'LEVEL_4', 'LEVEL_5', 'LEVEL_6', 'LEVEL_7', 'LEVEL_8', 'LEVEL_9', 'LEVEL_10');

-- CreateTable
CREATE TABLE "modules" (
    "id" TEXT NOT NULL,
    "module_name" TEXT NOT NULL,
    "module_rank" INTEGER NOT NULL,
    "module_img" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "modules_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "readings" (
    "id" TEXT NOT NULL,
    "reading_name" TEXT NOT NULL,
    "reading_rank" INTEGER NOT NULL,
    "reading_img" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "moduleId" TEXT NOT NULL,

    CONSTRAINT "readings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "los" (
    "id" TEXT NOT NULL,
    "los_name" TEXT NOT NULL,
    "los_rank" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "readingId" TEXT NOT NULL,

    CONSTRAINT "los_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "subtopics" (
    "id" TEXT NOT NULL,
    "subtopic_name" TEXT NOT NULL,
    "subtopic_rank" INTEGER NOT NULL,
    "notes_url" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "losId" TEXT NOT NULL,

    CONSTRAINT "subtopics_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "practice_questions" (
    "id" TEXT NOT NULL,
    "question" JSONB NOT NULL,
    "options" JSONB NOT NULL,
    "difficulty" "Difficulty" NOT NULL DEFAULT 'LEVEL_1',
    "correct_option" TEXT[],
    "explanation" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "subTopicId" TEXT NOT NULL,

    CONSTRAINT "practice_questions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "modules_module_rank_key" ON "modules"("module_rank");

-- CreateIndex
CREATE INDEX "readings_moduleId_idx" ON "readings"("moduleId");

-- CreateIndex
CREATE UNIQUE INDEX "readings_moduleId_reading_rank_key" ON "readings"("moduleId", "reading_rank");

-- CreateIndex
CREATE UNIQUE INDEX "los_readingId_los_rank_key" ON "los"("readingId", "los_rank");

-- CreateIndex
CREATE UNIQUE INDEX "subtopics_losId_subtopic_rank_key" ON "subtopics"("losId", "subtopic_rank");

-- CreateIndex
CREATE INDEX "practice_questions_subTopicId_idx" ON "practice_questions"("subTopicId");

-- AddForeignKey
ALTER TABLE "readings" ADD CONSTRAINT "readings_moduleId_fkey" FOREIGN KEY ("moduleId") REFERENCES "modules"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "los" ADD CONSTRAINT "los_readingId_fkey" FOREIGN KEY ("readingId") REFERENCES "readings"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "subtopics" ADD CONSTRAINT "subtopics_losId_fkey" FOREIGN KEY ("losId") REFERENCES "los"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "practice_questions" ADD CONSTRAINT "practice_questions_subTopicId_fkey" FOREIGN KEY ("subTopicId") REFERENCES "subtopics"("id") ON DELETE CASCADE ON UPDATE CASCADE;
