/*
  Warnings:

  - You are about to drop the column `status` on the `secondarycontent` table. All the data in the column will be lost.
  - Changed the type of `status` on the `corecontent` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "corecontent" DROP COLUMN "status",
ADD COLUMN     "status" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "secondarycontent" DROP COLUMN "status";

-- DropEnum
DROP TYPE "corestatus";
