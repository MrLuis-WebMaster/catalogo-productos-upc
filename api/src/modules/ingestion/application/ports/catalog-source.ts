import type { SourceRow } from "../../domain/source-row";

export interface CatalogSource {
  read(): Promise<SourceRow[]>;
}
