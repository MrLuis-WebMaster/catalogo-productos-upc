import type { UseFormReturn } from "react-hook-form";
import { Button } from "@/shared/ui/button";
import { Dialog } from "@/shared/ui/dialog";
import { Field, SelectField } from "@/shared/ui/field";
import type { Product, ProductDraft } from "@/modules/catalog/domain/product";

export function ProductForm({
  editing,
  categories,
  subOptions,
  form,
  busy,
  onSubmit,
  onClose,
}: {
  editing: Product | null;
  categories: { code: string }[];
  subOptions: { code: string }[];
  form: UseFormReturn<ProductDraft>;
  busy: boolean;
  onSubmit: (values: ProductDraft) => Promise<void>;
  onClose: () => void;
}) {
  const categoryCode = form.watch("categoryCode");

  return (
    <Dialog title={editing ? "Editar producto" : "Nuevo producto"} onClose={onClose}>
      <form className="flex flex-col gap-3" onSubmit={form.handleSubmit(onSubmit)}>
        <Field label="Descripción" {...form.register("upcDescription")} />
        <Field
          label="UPC"
          {...form.register("upcCode", { required: "upcCode es obligatorio" })}
          error={form.formState.errors.upcCode?.message}
        />
        <SelectField
          label="Categoría"
          {...form.register("categoryCode", {
            required: "categoryCode es obligatorio",
            onChange: () => form.setValue("subCategoryCode", ""),
          })}
          error={form.formState.errors.categoryCode?.message}
        >
          <option value="">Selecciona</option>
          {categories.map((category) => (
            <option key={category.code} value={category.code}>
              {category.code}
            </option>
          ))}
        </SelectField>
        <SelectField
          label="Subcategoría"
          {...form.register("subCategoryCode", { required: "subCategoryCode es obligatorio" })}
          error={form.formState.errors.subCategoryCode?.message}
          hint={categoryCode ? undefined : "Elige primero la categoría."}
          disabled={!categoryCode || busy}
        >
          <option value="">Selecciona</option>
          {subOptions.map((item) => (
            <option key={item.code} value={item.code}>
              {item.code}
            </option>
          ))}
        </SelectField>
        <div className="mt-2 flex flex-wrap gap-2">
          <Button type="submit" disabled={busy}>
            {busy ? "Guardando…" : "Guardar"}
          </Button>
          <Button tone="quiet" type="button" onClick={onClose} disabled={busy}>
            Cancelar
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
