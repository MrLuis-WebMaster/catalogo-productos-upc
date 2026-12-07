import { Module } from "@nestjs/common";
import {
  CreateProduct,
  DeleteProduct,
  GetProduct,
  ListCategories,
  ListProducts,
  ListSubcategories,
  UpdateProduct,
} from "./application/products";
import { CatalogAuthGuard } from "./infrastructure/catalog-auth.guard";
import { CatalogController } from "./infrastructure/catalog.controller";
import { PrismaCategoryStore, PrismaProductStore } from "./infrastructure/prisma-catalog.store";

@Module({
  controllers: [CatalogController],
  providers: [
    CatalogAuthGuard,
    PrismaProductStore,
    PrismaCategoryStore,
    { provide: ListProducts, useFactory: (products: PrismaProductStore) => new ListProducts(products), inject: [PrismaProductStore] },
    { provide: GetProduct, useFactory: (products: PrismaProductStore) => new GetProduct(products), inject: [PrismaProductStore] },
    {
      provide: CreateProduct,
      useFactory: (products: PrismaProductStore, categories: PrismaCategoryStore) => new CreateProduct(products, categories),
      inject: [PrismaProductStore, PrismaCategoryStore],
    },
    {
      provide: UpdateProduct,
      useFactory: (products: PrismaProductStore, categories: PrismaCategoryStore) => new UpdateProduct(products, categories),
      inject: [PrismaProductStore, PrismaCategoryStore],
    },
    { provide: DeleteProduct, useFactory: (products: PrismaProductStore) => new DeleteProduct(products), inject: [PrismaProductStore] },
    { provide: ListCategories, useFactory: (categories: PrismaCategoryStore) => new ListCategories(categories), inject: [PrismaCategoryStore] },
    {
      provide: ListSubcategories,
      useFactory: (categories: PrismaCategoryStore) => new ListSubcategories(categories),
      inject: [PrismaCategoryStore],
    },
  ],
})
export class CatalogModule {}
