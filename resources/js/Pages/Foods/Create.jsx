import React from "react";
import { Head, Link, useForm } from "@inertiajs/react";
import FoodForm from "./_Form";

export default function Create() {
  const { data, setData, post, processing, errors } = useForm({
    name: "",
    price: "",
    is_active: true,
  });

  const submit = (e) => {
    e.preventDefault();
    post(route("foods.store"));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Head title="Tambah Makanan" />
      <div className="mx-auto max-w-2xl p-6">
        <h1 className="text-2xl font-semibold">Tambah Makanan</h1>

        <FoodForm
          data={data}
          setData={setData}
          errors={errors}
          processing={processing}
          onSubmit={submit}
          submitLabel="Simpan"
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
