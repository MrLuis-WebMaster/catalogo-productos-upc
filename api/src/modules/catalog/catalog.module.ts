import { Module } from "@nestjs/common";
import { CreateProduct } from "./application/use-cases/create-product";
import { DeleteProduct } from "./application/use-cases/delete-product";
import { GetProduct } from "./application/use-cases/get-product";
import { ListCategories } from "./application/use-cases/list-categories";
import { ListProducts } from "./application/use-cases/list-products";
import { ListSubcategories } from "./application/use-cases/list-subcategories";
import { UpdateProduct } from "./application/use-cases/update-product";
import { CatalogAuthGuard } from "./infrastructure/adapters/http/catalog-auth.guard";
import { CatalogController } from "./infrastructure/adapters/http/catalog.controller";
import { PrismaCategoryStore } from "./infrastructure/adapters/persistence/prisma-category.store";
import { PrismaProductStore } from "./infrastructure/adapters/persistence/prisma-product.store";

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
