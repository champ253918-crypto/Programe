-- CreateTable
CREATE TABLE "imageofpost" (
    "id" SERIAL NOT NULL,
    "imgurl" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),
    "postId" INTEGER,

    CONSTRAINT "imageofpost_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "catagory" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "detail" TEXT NOT NULL,
    "slug" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),

    CONSTRAINT "catagory_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "imageofpost" ADD CONSTRAINT "imageofpost_postId_fkey" FOREIGN KEY ("postId") REFERENCES "post"("id") ON DELETE CASCADE ON UPDATE NO ACTION;
