import React from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, router, usePage } from "@inertiajs/react";

const rupiah = (n) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR" }).format(n);

export default function Index({ foods }) {
  const { flash } = usePage().props;

  const onDelete = (id) => {
    if (!confirm("Hapus item ini?")) return;
    router.delete(route("foods.destroy", id));
  };

  return (
    <AuthenticatedLayout
      header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Master Makanan</h2>}
    >
      <Head title="Master Makanan" />

      <div className="mx-auto max-w-5xl p-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Master Makanan</h1>
          <Link
            href={route("foods.create")}
            className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
          >
            + Tambah
          </Link>
        </div>

        {flash?.success && (
          <div className="mt-4 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800">
            {flash.success}
          </div>
        )}
        {flash?.error && (
          <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
            {flash.error}
          </div>
        )}

        <div className="mt-6 overflow-hidden rounded-xl border bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="p-3">Nama</th>
                <th className="p-3">Harga</th>
                <th className="p-3">Status</th>
                <th className="p-3"></th>
              </tr>
            </thead>
            <tbody>
              {foods.map((f) => (
                <tr key={f.id} className="border-t">
                  <td className="p-3">{f.name}</td>
                  <td className="p-3">{rupiah(f.price)}</td>
                  <td className="p-3">
                    {f.is_active ? (
                      <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-800">
                        Active
                      </span>
                    ) : (
                      <span className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-700">
                        Inactive
                      </span>
                    )}
                  </td>
                  <td className="p-3 text-right">
                    <Link
                      href={route("foods.edit", f.id)}
                      className="mr-3 text-sm font-medium text-blue-700 hover:underline"
                    >
                      Edit
                    </Link>
                    <button
                      type="button"
                      onClick={() => onDelete(f.id)}
                      className="text-sm font-medium text-red-700 hover:underline"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
              {foods.length === 0 && (
                <tr>
                  <td className="p-6 text-center text-gray-500" colSpan={4}>
                    Belum ada data.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AuthenticatedLayout>
  );
}
