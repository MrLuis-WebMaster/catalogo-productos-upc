import "dotenv/config";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { LoadCatalog } from "./modules/ingestion/application/use-cases/load-catalog";

async function main(): Promise<void> {
  const app = await NestFactory.createApplicationContext(AppModule, { logger: ["error"] });
  const summary = await app.get(LoadCatalog).execute();
  console.log(JSON.stringify(summary));
  await app.close();
}

void main();
