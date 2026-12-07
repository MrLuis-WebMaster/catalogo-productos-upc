import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { CatalogModule } from "./modules/catalog/catalog.module";
import { IdentityModule } from "./modules/identity/identity.module";
import { IngestionModule } from "./modules/ingestion/ingestion.module";
import { HealthController } from "./shared/health.controller";
import { PrismaModule } from "./shared/prisma.module";

@Module({
  imports: [PrismaModule, IdentityModule, IngestionModule, CatalogModule],
  controllers: [AppController, HealthController],
  providers: [AppService],
})
export class AppModule {}
