-- CreateEnum
CREATE TYPE "typeofuser" AS ENUM ('admin', 'user');

-- CreateEnum
CREATE TYPE "statusofuser" AS ENUM ('active', 'inactive');

-- CreateEnum
CREATE TYPE "statusofpost" AS ENUM ('public', 'private', 'draft');

-- CreateTable
CREATE TABLE "users" (
    "id" SERIAL NOT NULL,
    "fullname" TEXT NOT NULL,
    "dateofbirth" TIMESTAMP(3),
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "nameimage" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "experienceofwork" (
    "id" SERIAL NOT NULL,
    "nameofwork" TEXT NOT NULL,
    "startdateofwork" TIMESTAMP(3) NOT NULL,
    "enddateofwork" TIMESTAMP(3) NOT NULL,
    "detailofwork" TEXT NOT NULL,
    "usersId" INTEGER,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "experienceofwork_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "imageofwork" (
    "id" SERIAL NOT NULL,
    "urlimageofwork" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3) NOT NULL,
    "experienceofworkId" INTEGER,

    CONSTRAINT "imageofwork_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "post" (
    "id" SERIAL NOT NULL,
    "toppic" TEXT NOT NULL,
    "detail" JSONB NOT NULL,
    "statuspost" "statusofpost" NOT NULL DEFAULT 'public',
    "trume_nale" TEXT NOT NULL,
    "usersId" INTEGER,

    CONSTRAINT "post_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "postimg" (
    "id" SERIAL NOT NULL,
    "urlimgpost" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3) NOT NULL,
    "postId" INTEGER,

    CONSTRAINT "postimg_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tag" (
    "id" SERIAL NOT NULL,
    "tagname" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3) NOT NULL,
    "postimgId" INTEGER,

    CONSTRAINT "tag_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_fullname_key" ON "users"("fullname");

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE INDEX "users_fullname_email_idx" ON "users"("fullname", "email");

-- CreateIndex
CREATE UNIQUE INDEX "experienceofwork_nameofwork_key" ON "experienceofwork"("nameofwork");

-- CreateIndex
CREATE INDEX "experienceofwork_nameofwork_startdateofwork_enddateofwork_idx" ON "experienceofwork"("nameofwork", "startdateofwork", "enddateofwork");

-- CreateIndex
CREATE UNIQUE INDEX "post_toppic_key" ON "post"("toppic");

-- AddForeignKey
ALTER TABLE "experienceofwork" ADD CONSTRAINT "experienceofwork_usersId_fkey" FOREIGN KEY ("usersId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "imageofwork" ADD CONSTRAINT "imageofwork_experienceofworkId_fkey" FOREIGN KEY ("experienceofworkId") REFERENCES "experienceofwork"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "post" ADD CONSTRAINT "post_usersId_fkey" FOREIGN KEY ("usersId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "postimg" ADD CONSTRAINT "postimg_postId_fkey" FOREIGN KEY ("postId") REFERENCES "post"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "tag" ADD CONSTRAINT "tag_postimgId_fkey" FOREIGN KEY ("postimgId") REFERENCES "postimg"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;
