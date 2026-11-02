-- CreateEnum
CREATE TYPE "userstatus" AS ENUM ('active', 'inactive', 'banned');

-- CreateEnum
CREATE TYPE "usertype" AS ENUM ('admin', 'member');

-- CreateEnum
CREATE TYPE "corestatus" AS ENUM ('public', 'private', 'draft');

-- CreateEnum
CREATE TYPE "orderstatus" AS ENUM ('waitingpayment', 'paymentcompleted');

-- CreateTable
CREATE TABLE "users" (
    "userid" SERIAL NOT NULL,
    "fullname" TEXT NOT NULL,
    "dateofbirth" TIMESTAMP(3),
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "nameimage" TEXT,
    "phone" TEXT,
    "address" TEXT,
    "statususer" "userstatus" NOT NULL DEFAULT 'active',
    "usertype" "usertype" NOT NULL DEFAULT 'member',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),

    CONSTRAINT "users_pkey" PRIMARY KEY ("userid")
);

-- CreateTable
CREATE TABLE "corecontent" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "detail" TEXT NOT NULL,
    "thumnailimg_url" TEXT NOT NULL,
    "status" "corestatus" NOT NULL DEFAULT 'public',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),
    "usersId" INTEGER,

    CONSTRAINT "corecontent_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "secondarycontent" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "detail" TEXT NOT NULL,
    "thumnailimg_url" TEXT NOT NULL,
    "status" "corestatus" NOT NULL DEFAULT 'public',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),
    "corecontentId" INTEGER,

    CONSTRAINT "secondarycontent_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "orders" (
    "order_id" SERIAL NOT NULL,
    "order_date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "status" "orderstatus" NOT NULL DEFAULT 'waitingpayment',
    "total_amount" DOUBLE PRECISION NOT NULL,
    "usersUserid" INTEGER,

    CONSTRAINT "orders_pkey" PRIMARY KEY ("order_id")
);

-- CreateTable
CREATE TABLE "order_items" (
    "order_detail_id" SERIAL NOT NULL,
    "quantity" INTEGER NOT NULL,
    "unit_price" DOUBLE PRECISION NOT NULL,
    "subtotal" DOUBLE PRECISION NOT NULL,
    "ordersOrder_id" INTEGER,
    "corecontentId" INTEGER,

    CONSTRAINT "order_items_pkey" PRIMARY KEY ("order_detail_id")
);

-- CreateTable
CREATE TABLE "review" (
    "id" SERIAL NOT NULL,
    "rating" INTEGER NOT NULL,
    "comment" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "usersId" INTEGER,
    "corecontentId" INTEGER,

    CONSTRAINT "review_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "comment" (
    "id" SERIAL NOT NULL,
    "content" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),
    "usersId" INTEGER,
    "corecontentId" INTEGER,
    "parentId" INTEGER,

    CONSTRAINT "comment_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "users_phone_key" ON "users"("phone");

-- CreateIndex
CREATE INDEX "users_email_idx" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "corecontent_title_key" ON "corecontent"("title");

-- CreateIndex
CREATE UNIQUE INDEX "secondarycontent_title_key" ON "secondarycontent"("title");

-- AddForeignKey
ALTER TABLE "corecontent" ADD CONSTRAINT "corecontent_usersId_fkey" FOREIGN KEY ("usersId") REFERENCES "users"("userid") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "secondarycontent" ADD CONSTRAINT "secondarycontent_corecontentId_fkey" FOREIGN KEY ("corecontentId") REFERENCES "corecontent"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "orders" ADD CONSTRAINT "orders_usersUserid_fkey" FOREIGN KEY ("usersUserid") REFERENCES "users"("userid") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "order_items" ADD CONSTRAINT "order_items_ordersOrder_id_fkey" FOREIGN KEY ("ordersOrder_id") REFERENCES "orders"("order_id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "order_items" ADD CONSTRAINT "order_items_corecontentId_fkey" FOREIGN KEY ("corecontentId") REFERENCES "corecontent"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "review" ADD CONSTRAINT "review_usersId_fkey" FOREIGN KEY ("usersId") REFERENCES "users"("userid") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "review" ADD CONSTRAINT "review_corecontentId_fkey" FOREIGN KEY ("corecontentId") REFERENCES "corecontent"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "comment" ADD CONSTRAINT "comment_usersId_fkey" FOREIGN KEY ("usersId") REFERENCES "users"("userid") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "comment" ADD CONSTRAINT "comment_corecontentId_fkey" FOREIGN KEY ("corecontentId") REFERENCES "corecontent"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "comment" ADD CONSTRAINT "comment_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "comment"("id") ON DELETE CASCADE ON UPDATE CASCADE;
