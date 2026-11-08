/*
  Warnings:

  - Added the required column `video_url` to the `corecontent` table without a default value. This is not possible if the table is not empty.
  - Added the required column `video_url` to the `secondarycontent` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "corecontent" ADD COLUMN     "video_url" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "secondarycontent" ADD COLUMN     "video_url" TEXT NOT NULL;
