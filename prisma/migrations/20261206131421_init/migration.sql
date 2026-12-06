/*
  Warnings:

  - You are about to drop the `catagory` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `tagsId` to the `corecontent` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "corecontent" ADD COLUMN     "tagsId" INTEGER NOT NULL;

-- DropTable
DROP TABLE "catagory";

-- CreateTable
CREATE TABLE "tags" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "detail" TEXT NOT NULL,
    "slug" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),
    "corecontentId" INTEGER NOT NULL,
    "secondarycontentId" INTEGER NOT NULL,
    "postId" INTEGER,

    CONSTRAINT "tags_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "tags" ADD CONSTRAINT "tags_corecontentId_fkey" FOREIGN KEY ("corecontentId") REFERENCES "corecontent"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "tags" ADD CONSTRAINT "tags_secondarycontentId_fkey" FOREIGN KEY ("secondarycontentId") REFERENCES "secondarycontent"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "tags" ADD CONSTRAINT "tags_postId_fkey" FOREIGN KEY ("postId") REFERENCES "post"("id") ON DELETE CASCADE ON UPDATE NO ACTION;
