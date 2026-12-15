"use client";

import Button from "@/components/ui/button";
import { useState } from "react";
import CategoryForm from "./category-form";

export default function AddCategory() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold">Categories</h2>
        <Button
          aria-expanded={isOpen}
          className={
            isOpen
              ? "border border-zinc-700 hover:bg-zinc-800"
              : "bg-emerald-600 text-white hover:bg-emerald-500"
          }
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "Cancel" : "+ Add category"}
        </Button>
      </div>
      {isOpen && <CategoryForm />}
    </>
  );
}
