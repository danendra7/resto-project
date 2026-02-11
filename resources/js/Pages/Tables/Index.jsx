import React from "react";
import { Link } from "@inertiajs/react";
import { Head, router, usePage } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

export default function Index({ tables }) {
  const { auth, flash } = usePage().props;
  const user = auth?.user;

  const rawRoles = user?.roles ?? [];
  const roleNames = rawRoles.map((r) => (typeof r === "string" ? r : r.name));
  const isPelayan = roleNames.includes("pelayan");

  const openOrder = (tableId) => {
    router.post("/orders/open", { table_id: tableId });
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Head title="Meja" />

        <div className="border-b bg-white">
          <div className="mx-auto max-w-6xl px-6 py-4 flex justify-between items-center">
            <h1 className="text-lg font-semibold">Resto App</h1>

            <Link href={route("login")} className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 transition">
              Login Pelayan / Kasir
            </Link>
          </div>
        </div>

        <div className="mx-auto max-w-5xl p-6">
          <h2 className="text-2xl font-semibold">Daftar Meja</h2>
          <p className="mt-1 text-sm text-gray-600">
            Status: Available / Occupied
          </p>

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
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }


  return (
    
    <AuthenticatedLayout
      header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Meja</h2>}
    >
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
              {isPelayan && t.status === "occupied" && (
                <Link
                  href={`/orders/${t.open_order_id}`}
                  className="mt-3 block w-full rounded-lg border bg-white px-3 py-2 text-center text-sm font-medium text-gray-900"
                >
                  Lihat Order
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </AuthenticatedLayout>
  );
}
