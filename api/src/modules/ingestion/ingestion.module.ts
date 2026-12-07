import { Module } from "@nestjs/common";
import { LoadCatalog } from "./application/use-cases/load-catalog";
import { FileCatalogSource } from "./infrastructure/adapters/files/file-catalog-source";
import { PrismaLoadStore } from "./infrastructure/adapters/persistence/prisma-load.store";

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
