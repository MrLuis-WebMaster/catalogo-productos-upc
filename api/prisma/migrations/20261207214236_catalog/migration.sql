-- CreateTable
CREATE TABLE "Category" (
    "code" TEXT NOT NULL,

    CONSTRAINT "Category_pkey" PRIMARY KEY ("code")
);

-- CreateTable
CREATE TABLE "Subcategory" (
    "categoryCode" TEXT NOT NULL,
    "code" TEXT NOT NULL,

    CONSTRAINT "Subcategory_pkey" PRIMARY KEY ("categoryCode","code")
);

-- CreateTable
CREATE TABLE "Product" (
    "id" SERIAL NOT NULL,
    "sourceRow" INTEGER,
    "sourceId" TEXT NOT NULL,
    "upcCode" TEXT NOT NULL,
    "upcDescription" TEXT NOT NULL,
    "categoryCode" TEXT NOT NULL,
    "subCategoryCode" TEXT NOT NULL,
    "dateAdded" TEXT NOT NULL,
    "updatedDate" TEXT NOT NULL,
    "addedBy" TEXT NOT NULL,
    "modifiedBy" TEXT NOT NULL,

    CONSTRAINT "Product_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "User" (
    "id" SERIAL NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "role" TEXT NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Product_sourceRow_key" ON "Product"("sourceRow");

-- CreateIndex
CREATE INDEX "Product_upcCode_idx" ON "Product"("upcCode");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- AddForeignKey
ALTER TABLE "Subcategory" ADD CONSTRAINT "Subcategory_categoryCode_fkey" FOREIGN KEY ("categoryCode") REFERENCES "Category"("code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Product" ADD CONSTRAINT "Product_categoryCode_subCategoryCode_fkey" FOREIGN KEY ("categoryCode", "subCategoryCode") REFERENCES "Subcategory"("categoryCode", "code") ON DELETE RESTRICT ON UPDATE CASCADE;
