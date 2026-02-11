import React from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, router } from "@inertiajs/react";

export default function Index({ orders, filters }) {
  const setStatus = (status) => {
    router.get("/orders", status ? { status } : {}, { preserveState: true, replace: true });
  };

  return (
    <AuthenticatedLayout
      header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Orders</h2>}
    >
      <Head title="Orders" />

      <div className="mx-auto max-w-5xl p-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Orders</h1>

          <div className="flex gap-2">
            <button
              onClick={() => setStatus(null)}
              className={`rounded-lg px-3 py-2 text-sm border ${!filters?.status ? "bg-black text-white" : "bg-white"
                }`}
            >
              Semua
            </button>
            <button
              onClick={() => setStatus("open")}
              className={`rounded-lg px-3 py-2 text-sm border ${filters?.status === "open" ? "bg-black text-white" : "bg-white"
                }`}
            >
              Open
            </button>
            <button
              onClick={() => setStatus("closed")}
              className={`rounded-lg px-3 py-2 text-sm border ${filters?.status === "closed" ? "bg-black text-white" : "bg-white"
                }`}
            >
              Closed
            </button>
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-xl border bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3">Order</th>
                <th className="p-3">Meja</th>
                <th className="p-3">Status</th>
                <th className="p-3"></th>
              </tr>
            </thead>
            <tbody>
              {orders.data.map((o) => (
                <tr key={o.id} className="border-t">
                  <td className="p-3">#{o.id}</td>
                  <td className="p-3">Meja {o.table_number}</td>
                  <td className="p-3">
                    <span
                      className={`rounded-full px-2 py-1 text-xs ${o.status === "open"
                          ? "bg-green-100 text-green-800"
                          : "bg-gray-100 text-gray-700"
                        }`}
                    >
                      {o.status}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    <Link
                      className="text-blue-700 font-medium hover:underline"
                      href={`/orders/${o.id}`}
                    >
                      Detail
                    </Link>
                    <span className="mx-2 text-gray-300">|</span>
                    <Link
                      className="text-gray-700 font-medium hover:underline"
                      href={`/orders/${o.id}/receipt`}
                    >
                      Receipt
                    </Link>
                  </td>
                </tr>
              ))}

              {orders.data.length === 0 && (
                <tr>
                  <td className="p-6 text-center text-gray-500" colSpan={4}>
                    Tidak ada data.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex items-center justify-between text-sm">
          <div className="text-gray-600">
            Page {orders.current_page} / {orders.last_page}
          </div>
          <div className="flex gap-2">
            {orders.prev_page_url && (
              <button
                onClick={() => router.visit(orders.prev_page_url)}
                className="rounded border px-3 py-1 hover:bg-gray-50"
              >
                Prev
              </button>
            )}
            {orders.next_page_url && (
              <button
                onClick={() => router.visit(orders.next_page_url)}
                className="rounded border px-3 py-1 hover:bg-gray-50"
              >
                Next
              </button>
            )}
          </div>
        </div>
      </div>
    </AuthenticatedLayout>
  );
}
