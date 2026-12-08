"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { createProduct } from "@/modules/catalog/application/use-cases/create-product";
import { loadCatalog } from "@/modules/catalog/application/use-cases/load-catalog";
import { removeProduct } from "@/modules/catalog/application/use-cases/remove-product";
import { updateProduct } from "@/modules/catalog/application/use-cases/update-product";
import { emptyProduct, type Category, type Product, type ProductDraft, type Subcategory } from "@/modules/catalog/domain/product";
import { httpCatalog } from "@/modules/catalog/infrastructure/adapters/http/catalog-client";
import { useProductQuery } from "@/modules/catalog/infrastructure/hooks/use-product-query";
import { useSession } from "@/shared/infrastructure/session/use-session";

function fieldMessage(caught: unknown): { field: "upcCode" | "categoryCode" | "subCategoryCode"; message: string } | null {
  if (!(caught instanceof Error)) return null;
  for (const field of ["upcCode", "categoryCode", "subCategoryCode"] as const) {
    if (caught.message.startsWith(field)) return { field, message: caught.message };
  }
  return null;
}

export function useCatalog(options?: { createOnOpen?: boolean; search?: string; categoryCode?: string }) {
  const { role, ready, signOut, canMaintain } = useSession();
  const list = useProductQuery({ search: options?.search, categoryCode: options?.categoryCode });
  const [categories, setCategories] = useState<Category[]>([]);
  const [subs, setSubs] = useState<Subcategory[]>([]);
  const [selected, setSelected] = useState<Product | null>(null);
  const [editing, setEditing] = useState<Product | null | undefined>(undefined);
  const [pendingDelete, setPendingDelete] = useState<Product | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const form = useForm<ProductDraft>({ defaultValues: emptyProduct });
  const opened = useRef(false);

  useEffect(() => {
    if (!ready) return;
    loadCatalog(httpCatalog)
      .then((catalog) => {
        setCategories(catalog.categories);
        setSubs(catalog.subcategories);
      })
      .catch((caught) => setError(caught instanceof Error ? caught.message : "No se pudo cargar"))
      .finally(() => setLoading(false));
  }, [ready]);

  useEffect(() => {
    if (!options?.createOnOpen || !canMaintain || opened.current) return;
    opened.current = true;
    setSelected(null);
    setNotice("");
    setEditing(null);
    form.reset(emptyProduct);
  }, [options?.createOnOpen, canMaintain, form]);

  const categoryCode = form.watch("categoryCode");
  const subOptions = useMemo(
    () => subs.filter((item) => item.categoryCode === categoryCode),
    [subs, categoryCode],
  );
  const filterSubs = useMemo(
    () => subs.filter((item) => item.categoryCode === list.query.categoryCode),
    [subs, list.query.categoryCode],
  );

  async function onSave(values: ProductDraft) {
    const now = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
    const actor = role ?? "";
    const wasEditing = editing;
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const rejection = wasEditing
        ? await updateProduct(httpCatalog, wasEditing, values, list.result.items, subOptions, actor, now)
        : await createProduct(httpCatalog, values, list.result.items, subOptions, actor, now);
      if (rejection) {
        form.setError(rejection.field, { message: rejection.message });
        return;
      }
      setEditing(undefined);
      setNotice(wasEditing ? "Producto actualizado." : "Producto creado.");
      await list.reload();
    } catch (caught) {
      const named = fieldMessage(caught);
      if (named) {
        form.setError(named.field, { message: named.message });
        return;
      }
      setError(caught instanceof Error ? caught.message : "No se pudo guardar");
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (!pendingDelete) return;
    setSaving(true);
    setError("");
    setNotice("");
    try {
      await removeProduct(httpCatalog, pendingDelete.id);
      setPendingDelete(null);
      setSelected(null);
      setNotice("Producto eliminado.");
      await list.reload();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "No se pudo eliminar");
    } finally {
      setSaving(false);
    }
  }

  return {
    categories,
    subOptions,
    filterSubs,
    selected,
    editing,
    pendingDelete,
    error,
    notice,
    loading,
    saving,
    role,
    form,
    list,
    canMaintain,
    open: setSelected,
    close: () => setSelected(null),
    openCreate: () => {
      setSelected(null);
      setNotice("");
      setEditing(null);
      form.reset(emptyProduct);
    },
    openEdit: (product: Product) => {
      setEditing(product);
      form.reset(product);
      setSelected(null);
    },
    closeForm: () => setEditing(undefined),
    askDelete: (product: Product) => {
      setPendingDelete(product);
      setSelected(null);
    },
    cancelDelete: () => setPendingDelete(null),
    onSave,
    confirmDelete,
    signOut,
  };
}
