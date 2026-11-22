/*
  Warnings:

  - You are about to drop the column `video_url` on the `secondarycontent` table. All the data in the column will be lost.
  - Added the required column `catagory` to the `corecontent` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "corecontent" ADD COLUMN     "catagory" TEXT NOT NULL,
ALTER COLUMN "status" DROP DEFAULT;

-- AlterTable
ALTER TABLE "secondarycontent" DROP COLUMN "video_url";
