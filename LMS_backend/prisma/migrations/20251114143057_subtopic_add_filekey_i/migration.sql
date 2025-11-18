/*
  Warnings:

  - You are about to drop the column `notes_url` on the `subtopics` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "subtopics" DROP COLUMN "notes_url",
ADD COLUMN     "notes_file_key" TEXT NOT NULL DEFAULT 'legacy/placeholder.pdf';
