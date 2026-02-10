import React from "react";
import { Head, router, usePage } from "@inertiajs/react";

export default function Index({ tables }) {
  const { auth, flash } = usePage().props;

  // Spatie biasanya ngasih roles sebagai array of string ATAU array of object.
  // Biar aman, handle dua-duanya:
  const rawRoles = auth?.user?.roles ?? [];
  const roleNames = rawRoles.map((r) => (typeof r === "string" ? r : r.name));
  const isPelayan = roleNames.includes("pelayan");

  const openOrder = (tableId) => {
    router.post("/orders/open", { table_id: tableId });
  };
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Head title="Meja" />

      <div className="mx-auto max-w-5xl p-6">
        <h1 className="text-2xl font-semibold">Daftar Meja</h1>
        <p className="mt-1 text-sm text-gray-600">Status: Available / Occupied</p>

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

        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {tables.map((t) => (
            <div key={t.id} className="rounded-xl border bg-white p-4 shadow-sm">
              <div className="text-lg font-medium">Meja {t.number}</div>

              <div className="mt-2">
                {t.status === "available" ? (
                  <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-1 text-xs font-medium text-green-800">
                    Available
                  </span>
                ) : (
                  <span className="inline-flex items-center rounded-full bg-red-100 px-2.5 py-1 text-xs font-medium text-red-800">
                    Occupied
                  </span>
                )}
              </div>

              {isPelayan && t.status === "available" && (
                <button
                  onClick={() => openOrder(t.id)}
                  className="mt-3 w-full rounded-lg bg-black px-3 py-2 text-sm font-medium text-white"
                >
                  Open Order
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
