"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2, Check } from "lucide-react";
import { useCatalogStore } from "@/store/useCatalogStore";
import { useUIStore } from "@/store/useUIStore";
import { Category, CategorySlug } from "@/types";
import { slugify } from "@/lib/utils";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";

export default function AdminCategoriesPage() {
  const categories = useCatalogStore((s) => s.categories);
  const addCategory = useCatalogStore((s) => s.addCategory);
  const updateCategory = useCatalogStore((s) => s.updateCategory);
  const deleteCategory = useCatalogStore((s) => s.deleteCategory);
  const addToast = useUIStore((s) => s.addToast);

  const [editing, setEditing] = useState<Category | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [tag, setTag] = useState("");
  const [desc, setDesc] = useState("");
  const [image, setImage] = useState("/images/food-truffle-burger.jpg");
  const [toDelete, setToDelete] = useState<Category | null>(null);

  const openNew = () => {
    setEditing(null);
    setName("");
    setTag("10 / SEASONAL");
    setDesc("");
    setImage("/images/food-truffle-burger.jpg");
    setShowForm(true);
  };

  const openEdit = (c: Category) => {
    setEditing(c);
    setName(c.name);
    setTag(c.editorialTag);
    setDesc(c.description);
    setImage(c.image);
    setShowForm(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    if (editing) {
      updateCategory(editing.id, {
        name,
        editorialTag: tag,
        description: desc,
        image,
      });
      addToast({ title: "Category Updated", variant: "success" });
    } else {
      addCategory({
        id: `cat-${Date.now()}`,
        slug: slugify(name) as CategorySlug,
        name,
        editorialTag: tag || "NEW KITCHEN",
        description: desc || "Curated dishes crafted fresh to order.",
        image,
        featuredOnHome: true,
        itemCount: 0,
      });
      addToast({ title: "Category Created", variant: "success" });
    }
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-[#F7F3EC]">
            Kitchen Categories ({categories.length})
          </h1>
          <p className="mt-1 text-xs text-[#A6A198]">
            Manage culinary pillars displayed across navigation and homepage rails.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 rounded-full bg-[#FF6633] px-5 py-2.5 text-xs font-bold text-[#0B0B0A] uppercase"
        >
          <Plus className="h-4 w-4" /> Add Category
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSave}
          className="rounded-3xl border border-[#F7F3EC]/15 bg-[#1C1B18] p-6"
        >
          <h2 className="font-display text-lg font-bold text-[#F7F3EC]">
            {editing ? `Edit ${editing.name}` : "New Category"}
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Category Name"
              required
              className="rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-4 py-2.5 text-sm text-[#F7F3EC]"
            />
            <input
              value={tag}
              onChange={(e) => setTag(e.target.value)}
              placeholder="Editorial Tag"
              className="rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-4 py-2.5 text-sm text-[#F7F3EC]"
            />
            <input
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="Image path"
              className="rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-4 py-2.5 text-sm text-[#F7F3EC] sm:col-span-2"
            />
            <textarea
              rows={2}
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Short editorial description"
              className="rounded-xl border border-[#F7F3EC]/12 bg-[#0B0B0A] px-4 py-2.5 text-sm text-[#F7F3EC] sm:col-span-2"
            />
          </div>
          <div className="mt-4 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-full border border-[#F7F3EC]/15 px-5 py-2 text-xs text-[#A6A198]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6633] px-6 py-2 text-xs font-bold text-[#0B0B0A] uppercase"
            >
              <Check className="h-3.5 w-3.5" /> Save Category
            </button>
          </div>
        </form>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="overflow-hidden rounded-3xl border border-[#F7F3EC]/10 bg-[#151513]"
          >
            <img
              src={cat.image}
              alt={cat.name}
              className="h-40 w-full object-cover"
            />
            <div className="p-5">
              <p className="font-mono text-[10px] tracking-wider text-[#E9A23B] uppercase">
                {cat.editorialTag}
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-[#F7F3EC]">
                {cat.name}
              </h3>
              <p className="mt-1.5 line-clamp-2 text-xs text-[#A6A198]">
                {cat.description}
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-[#F7F3EC]/8 pt-3">
                <span className="font-mono text-xs text-[#A6A198]">
                  {cat.itemCount} plates
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(cat)}
                    className="rounded-lg border border-[#F7F3EC]/12 p-1.5 text-[#A6A198] hover:text-[#FF6633]"
                    aria-label={`Edit ${cat.name}`}
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setToDelete(cat)}
                    className="rounded-lg border border-[#F7F3EC]/12 p-1.5 text-[#A6A198] hover:text-red-400"
                    aria-label={`Delete ${cat.name}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Delete Category"
        description={`Delete category "${toDelete?.name}"? Dishes under it remain in the catalog.`}
        onCancel={() => setToDelete(null)}
        onConfirm={() => {
          if (toDelete) {
            deleteCategory(toDelete.id);
            addToast({ title: "Category Deleted", variant: "info" });
          }
          setToDelete(null);
        }}
      />
    </div>
  );
}
