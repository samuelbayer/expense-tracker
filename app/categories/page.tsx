import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import DeleteButton from "./delete-button";
import EditCategory from "./edit-category-form";
import AddCategory from "./add-category";

export default function CategoriesPage() {
  return (
    <>
      <div className="mb-6">
        <AddCategory />
      </div>
      <Suspense fallback={<div className="text-zinc-400">Loading...</div>}>
        <CategoriesContent />
      </Suspense>
    </>
  );
}

async function CategoriesContent() {
  await connection();
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;

  if (!claims) {
    redirect("/login");
  }

  const { data: categories, error } = await supabase
    .from("categories")
    .select("id, name, color")
    .order("name");

  if (error) {
    console.error(error.message);
    return <p className="text-red-400">Could not load your categories.</p>;
  }

  return (
    <>
      {categories.length !== 0 ? (
        <ul className="space-y-3">
          {categories.map((cat) => (
            <li
              className="flex items-center justify-between gap-3 rounded border border-zinc-800 bg-zinc-900 p-3"
              key={cat.id}
            >
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="inline-block h-4 w-4 rounded-full"
                  style={{ backgroundColor: cat.color }}
                ></span>
                <p className="font-medium">{cat.name}</p>
              </div>
              <div className="flex items-center gap-2">
                <DeleteButton catId={cat.id} />
                <EditCategory
                  key={`${cat.id}-${cat.name}-${cat.color}`}
                  name={cat.name}
                  color={cat.color}
                  catId={cat.id}
                />
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-zinc-400">
          You don&apos;t have any categories yet. Click &quot;+ Add
          category&quot; to create one.{" "}
        </p>
      )}
    </>
  );
}
