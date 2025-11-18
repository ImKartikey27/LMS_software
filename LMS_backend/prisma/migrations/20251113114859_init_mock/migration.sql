/*
  Warnings:

  - The values [Paper_1,Paper_2] on the enum `Paper` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "Paper_new" AS ENUM ('PAPER_1', 'PAPER_2');
ALTER TABLE "MockExam" ALTER COLUMN "paper" TYPE "Paper_new" USING ("paper"::text::"Paper_new");
ALTER TYPE "Paper" RENAME TO "Paper_old";
ALTER TYPE "Paper_new" RENAME TO "Paper";
DROP TYPE "public"."Paper_old";
COMMIT;
