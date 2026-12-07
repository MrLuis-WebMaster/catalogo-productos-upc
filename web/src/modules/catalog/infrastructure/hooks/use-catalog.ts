"use client";

import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { createProduct } from "@/modules/catalog/application/use-cases/create-product";
import { loadCatalog } from "@/modules/catalog/application/use-cases/load-catalog";
import { removeProduct } from "@/modules/catalog/application/use-cases/remove-product";
import { updateProduct } from "@/modules/catalog/application/use-cases/update-product";
import { emptyProduct, type Category, type Product, type ProductDraft, type Subcategory } from "@/modules/catalog/domain/product";
import { httpCatalog } from "@/modules/catalog/infrastructure/adapters/http/catalog-client";
import { canMaintainCatalog, type Role } from "@/shared/domain/role";
import { session } from "@/shared/infrastructure/session/session";

export function useCatalog() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [subs, setSubs] = useState<Subcategory[]>([]);
  const [selected, setSelected] = useState<Product | null>(null);
  const [editing, setEditing] = useState<Product | null | undefined>(undefined);
  const [pendingDelete, setPendingDelete] = useState<Product | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [role, setRole] = useState<Role | null>(null);
  const form = useForm<ProductDraft>({ defaultValues: emptyProduct });

  async function refresh() {
    const catalog = await loadCatalog(httpCatalog);
    setProducts(catalog.products);
    setCategories(catalog.categories);
    setSubs(catalog.subcategories);
  }

  useEffect(() => {
    const token = session.read();
    if (!token) {
      router.replace("/");
      return;
    }
    setRole(session.role(token));
    refresh()
      .catch((caught) => setError(caught instanceof Error ? caught.message : "No se pudo cargar"))
      .finally(() => setLoading(false));
  }, [router]);

  const categoryCode = form.watch("categoryCode");
  const subOptions = useMemo(
    () => subs.filter((item) => item.categoryCode === categoryCode),
    [subs, categoryCode],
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
        ? await updateProduct(httpCatalog, wasEditing, values, products, subOptions, actor, now)
        : await createProduct(httpCatalog, values, products, subOptions, actor, now);
      if (rejection) {
        form.setError(rejection.field, { message: rejection.message });
        return;
      }
      setEditing(undefined);
      setNotice(wasEditing ? "Producto actualizado." : "Producto creado.");
      await refresh();
    } catch (caught) {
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
      await refresh();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "No se pudo eliminar");
    } finally {
      setSaving(false);
    }
  }

  return {
    products,
    categories,
    subOptions,
    selected,
    editing,
    pendingDelete,
    error,
    notice,
    loading,
    saving,
    role,
    form,
    canMaintain: canMaintainCatalog(role),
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
    signOut: () => {
      session.clear();
      router.replace("/");
    },
  };
}
