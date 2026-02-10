import React from "react";
import { Head, Link, useForm } from "@inertiajs/react";
import FoodForm from "./_Form";

export default function Edit({ foods }) {
  const { data, setData, put, processing, errors } = useForm({
    name: foods.name ?? "",
    price: foods.price ?? 0,
    is_active: !!foods.is_active,
  });

  const submit = (e) => {
    e.preventDefault();
    put(route("foods.update", foods.id));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Head title="Edit Makanan" />
      <div className="mx-auto max-w-2xl p-6">
        <h1 className="text-2xl font-semibold">Edit Makanan</h1>

        <FoodForm
          data={data}
          setData={setData}
          errors={errors}
          processing={processing}
          onSubmit={submit}
          submitLabel="Update"
        />

        <div className="mt-6">
          <Link href={route("foods.index")} className="text-sm underline">
            ← Kembali
          </Link>
        </div>
      </div>
    </div>
  );
}
