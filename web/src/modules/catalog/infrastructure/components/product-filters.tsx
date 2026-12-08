import { PAGE_SIZES, type PageSize } from "@/modules/catalog/domain/product-page";
import { Field, SelectField } from "@/shared/ui/field";

export function ProductFilters({
  search,
  categoryCode,
  subCategoryCode,
  pageSize,
  categories,
  subOptions,
  onSearch,
  onCategory,
  onSubcategory,
  onPageSize,
}: {
  search: string;
  categoryCode: string;
  subCategoryCode: string;
  pageSize: PageSize;
  categories: { code: string }[];
  subOptions: { code: string }[];
  onSearch: (value: string) => void;
  onCategory: (value: string) => void;
  onSubcategory: (value: string) => void;
  onPageSize: (value: PageSize) => void;
}) {
  return (
    <div className="grid gap-3 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)_7.5rem]">
      <Field
        label="Buscar"
        name="search"
        value={search}
        placeholder="Descripción, UPC o código"
        onChange={(event) => onSearch(event.target.value)}
      />
      <SelectField label="Categoría" name="category" value={categoryCode} onChange={(event) => onCategory(event.target.value)}>
        <option value="">Todas</option>
        {categories.map((category) => (
          <option key={category.code} value={category.code}>
            {category.code}
          </option>
        ))}
      </SelectField>
      <SelectField
        label="Subcategoría"
        name="subcategory"
        value={subCategoryCode}
        disabled={!categoryCode}
        hint={categoryCode ? undefined : "Elige primero la categoría."}
        onChange={(event) => onSubcategory(event.target.value)}
      >
        <option value="">Todas</option>
        {subOptions.map((item) => (
          <option key={item.code} value={item.code}>
            {item.code}
          </option>
        ))}
      </SelectField>
      <SelectField
        label="Por página"
        name="pageSize"
        value={String(pageSize)}
        onChange={(event) => onPageSize(Number(event.target.value) as PageSize)}
      >
        {PAGE_SIZES.map((size) => (
          <option key={size} value={size}>
            {size}
          </option>
        ))}
      </SelectField>
    </div>
  );
}
