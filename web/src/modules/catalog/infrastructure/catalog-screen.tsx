"use client";

import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { Banner } from "@/shared/ui/banner";
import { Button } from "@/shared/ui/button";
import { Dialog } from "@/shared/ui/dialog";
import { Field, SelectField } from "@/shared/ui/field";
import { Table } from "@/shared/ui/table";
import { api } from "@/modules/catalog/infrastructure/http";
import { session } from "@/modules/identity/infrastructure/session";

type Product = {
  id: number;
  upcCode: string;
  upcDescription: string;
  categoryCode: string;
  subCategoryCode: string;
  dateAdded: string;
  updatedDate: string;
  addedBy: string;
  modifiedBy: string;
};

type FormValues = {
  upcCode: string;
  upcDescription: string;
  categoryCode: string;
  subCategoryCode: string;
};

const empty: FormValues = { upcCode: "", upcDescription: "", categoryCode: "", subCategoryCode: "" };

export function CatalogScreen() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<{ code: string }[]>([]);
  const [subs, setSubs] = useState<{ code: string; categoryCode: string }[]>([]);
  const [selected, setSelected] = useState<Product | null>(null);
  const [editing, setEditing] = useState<Product | null | undefined>(undefined);
  const [pendingDelete, setPendingDelete] = useState<Product | null>(null);
  const [error, setError] = useState("");
  const [role, setRole] = useState("");
  const form = useForm<FormValues>({ defaultValues: empty });

  const admin = role === "admin";

  async function load() {
    const [items, cats] = await Promise.all([
      api<Product[]>("/products"),
      api<{ code: string }[]>("/categories"),
    ]);
    const groups = await Promise.all(
      cats
        .filter((category) => category.code !== "")
        .map((category) =>
          api<{ code: string; categoryCode: string }[]>(
            `/categories/${encodeURIComponent(category.code)}/subcategories`,
          ),
        ),
    );
    setProducts(items);
    setCategories(cats);
    setSubs(groups.flat());
  }

  useEffect(() => {
    const token = session.read();
    if (!token) {
      router.replace("/");
      return;
    }
    setRole(session.role(token));
    load().catch((caught) => setError(caught instanceof Error ? caught.message : "No se pudo cargar"));
  }, [router]);

  const categoryCode = form.watch("categoryCode");
  const subOptions = useMemo(
    () => subs.filter((item) => item.categoryCode === categoryCode),
    [subs, categoryCode],
  );

  function openCreate() {
    setEditing(null);
    form.reset(empty);
  }

  function openEdit(product: Product) {
    setEditing(product);
    form.reset(product);
  }

  async function onSave(values: FormValues) {
    const duplicate = products.some((item) => item.upcCode === values.upcCode && item.id !== editing?.id);
    if (duplicate) {
      form.setError("upcCode", { message: "upcCode ya existe" });
      return;
    }
    if (!subOptions.some((item) => item.code === values.subCategoryCode)) {
      form.setError("subCategoryCode", { message: "subCategoryCode no pertenece a la categoría" });
      return;
    }
    const now = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
    const body = {
      ...values,
      dateAdded: editing?.dateAdded || now,
      updatedDate: now,
      addedBy: editing?.addedBy || role,
      modifiedBy: role,
    };
    const path = editing ? `/products/${editing.id}` : "/products";
    try {
      await api(path, { method: editing ? "PUT" : "POST", tokenInBody: true, body: JSON.stringify(body) });
      setEditing(undefined);
      await load();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "No se pudo guardar");
    }
  }

  async function confirmDelete() {
    if (!pendingDelete) return;
    try {
      await api(`/products/${pendingDelete.id}/delete`, { tokenInBody: true, body: "{}" });
      setPendingDelete(null);
      setSelected(null);
      await load();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "No se pudo eliminar");
    }
  }

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8">
      <header className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-teal-800">Catálogo UPC</p>
          <h1 className="text-2xl font-semibold text-slate-900">Productos</h1>
        </div>
        <div className="flex gap-2">
          {admin ? <Button onClick={openCreate}>Nuevo producto</Button> : null}
          <Button
            tone="quiet"
            onClick={() => {
              session.clear();
              router.replace("/");
            }}
          >
            Cerrar sesión
          </Button>
        </div>
      </header>
      {error ? <Banner>{error}</Banner> : null}
      <Table>
        <thead className="bg-slate-50 text-slate-600">
          <tr>
            {["Descripción", "UPC", "Categoría", "Subcategoría", "Alta", "Modificación", ""].map((heading) => (
              <th key={heading} className="px-3 py-2 font-medium">{heading}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id} className="border-t border-slate-200">
              <td className="px-3 py-2">{product.upcDescription}</td>
              <td className="px-3 py-2">{product.upcCode}</td>
              <td className="px-3 py-2">{product.categoryCode}</td>
              <td className="px-3 py-2">{product.subCategoryCode}</td>
              <td className="px-3 py-2">{product.dateAdded}</td>
              <td className="px-3 py-2">{product.updatedDate}</td>
              <td className="px-3 py-2">
                <button className="text-teal-800" onClick={() => setSelected(product)} type="button">Ver</button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {selected ? (
        <Dialog title={selected.upcDescription || "Producto"}>
          <dl className="grid grid-cols-2 gap-2 text-sm text-slate-700">
            {Object.entries(selected).map(([key, value]) => (
              <div key={key}>
                <dt className="text-slate-500">{key}</dt>
                <dd>{String(value)}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 flex gap-2">
            {admin ? <Button onClick={() => { openEdit(selected); setSelected(null); }}>Editar</Button> : null}
            {admin ? <Button tone="danger" onClick={() => { setPendingDelete(selected); setSelected(null); }}>Eliminar</Button> : null}
            <Button tone="quiet" onClick={() => setSelected(null)}>Cerrar</Button>
          </div>
        </Dialog>
      ) : null}

      {editing !== undefined ? (
        <Dialog title={editing ? "Editar producto" : "Nuevo producto"}>
          <form className="flex flex-col gap-3" onSubmit={form.handleSubmit(onSave)}>
            <Field label="Descripción" {...form.register("upcDescription")} />
            <Field label="UPC" {...form.register("upcCode", { required: "upcCode es obligatorio" })} error={form.formState.errors.upcCode?.message} />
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
                <option key={category.code} value={category.code}>{category.code}</option>
              ))}
            </SelectField>
            <SelectField label="Subcategoría" {...form.register("subCategoryCode", { required: "subCategoryCode es obligatorio" })} error={form.formState.errors.subCategoryCode?.message}>
              <option value="">Selecciona</option>
              {subOptions.map((item) => (
                <option key={item.code} value={item.code}>{item.code}</option>
              ))}
            </SelectField>
            <div className="flex gap-2">
              <Button type="submit">Guardar</Button>
              <Button tone="quiet" type="button" onClick={() => setEditing(undefined)}>Cancelar</Button>
            </div>
          </form>
        </Dialog>
      ) : null}

      {pendingDelete ? (
        <Dialog title="Eliminar producto">
          <p className="text-sm text-slate-700">¿Eliminar {pendingDelete.upcDescription}?</p>
          <div className="mt-4 flex gap-2">
            <Button tone="danger" onClick={confirmDelete}>Eliminar</Button>
            <Button tone="quiet" onClick={() => setPendingDelete(null)}>Cancelar</Button>
          </div>
        </Dialog>
      ) : null}
    </main>
  );
}
