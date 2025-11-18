-- AlterTable
ALTER TABLE "users" ADD COLUMN     "forgetPass" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "forgetPassExpiry" TIMESTAMP(3);
