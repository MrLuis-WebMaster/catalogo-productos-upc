import { Module } from "@nestjs/common";
import { LoadCatalog } from "./application/load-catalog";
import { FileCatalogSource, PrismaLoadStore } from "./infrastructure/prisma-load.store";

@Module({
  providers: [
    FileCatalogSource,
    PrismaLoadStore,
    {
      provide: LoadCatalog,
      useFactory: (source: FileCatalogSource, store: PrismaLoadStore) => new LoadCatalog(source, store),
      inject: [FileCatalogSource, PrismaLoadStore],
    },
  ],
  exports: [LoadCatalog],
})
export class IngestionModule {}
