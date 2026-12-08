import { Body, Controller, Get, Param, ParseIntPipe, Post, Put, Query, UseGuards } from "@nestjs/common";
import { IsNotEmpty, IsString } from "class-validator";
import { CreateProduct } from "../../../application/use-cases/create-product";
import { DeleteProduct } from "../../../application/use-cases/delete-product";
import { GetProduct } from "../../../application/use-cases/get-product";
import { ListCategories } from "../../../application/use-cases/list-categories";
import { ListProducts } from "../../../application/use-cases/list-products";
import { ListSubcategories } from "../../../application/use-cases/list-subcategories";
import { UpdateProduct } from "../../../application/use-cases/update-product";
import type { ProductInput } from "../../../domain/product-rules";
import { CatalogAuthGuard } from "./catalog-auth.guard";

class ProductBody implements ProductInput {
  @IsString()
  @IsNotEmpty()
  upcCode!: string;

  @IsString()
  upcDescription!: string;

  @IsString()
  @IsNotEmpty()
  categoryCode!: string;

  @IsString()
  @IsNotEmpty()
  subCategoryCode!: string;

  @IsString()
  dateAdded!: string;

  @IsString()
  updatedDate!: string;

  @IsString()
  addedBy!: string;

  @IsString()
  modifiedBy!: string;

  @IsString()
  token!: string;
}

@Controller()
@UseGuards(CatalogAuthGuard)
export class CatalogController {
  constructor(
    private readonly listProducts: ListProducts,
    private readonly getProduct: GetProduct,
    private readonly createProduct: CreateProduct,
    private readonly updateProduct: UpdateProduct,
    private readonly deleteProduct: DeleteProduct,
    private readonly listCategories: ListCategories,
    private readonly listSubcategories: ListSubcategories,
  ) {}

  @Get("products")
  products(
    @Query("search") search = "",
    @Query("categoryCode") categoryCode = "",
    @Query("subCategoryCode") subCategoryCode = "",
    @Query("sort") sort = "",
    @Query("direction") direction = "",
    @Query("page") page = "",
    @Query("pageSize") pageSize = "",
  ) {
    return this.listProducts.execute({ search, categoryCode, subCategoryCode, sort, direction, page, pageSize });
  }

  @Get("products/:id/delete")
  remove(@Param("id", ParseIntPipe) id: number) {
    return this.deleteProduct.execute(id);
  }

  @Get("products/:id")
  product(@Param("id", ParseIntPipe) id: number) {
    return this.getProduct.execute(id);
  }

  @Post("products")
  create(@Body() body: ProductBody) {
    const { token, ...input } = body;
    void token;
    return this.createProduct.execute(input);
  }

  @Put("products/:id")
  update(@Param("id", ParseIntPipe) id: number, @Body() body: ProductBody) {
    const { token, ...input } = body;
    void token;
    return this.updateProduct.execute(id, input);
  }

  @Get("categories")
  categories() {
    return this.listCategories.execute();
  }

  @Get("categories/:categoryCode/subcategories")
  subcategories(@Param("categoryCode") categoryCode: string) {
    return this.listSubcategories.execute(categoryCode);
  }
}
