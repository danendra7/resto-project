import React from "react";
import { Head, Link, router, useForm, usePage } from "@inertiajs/react";


const rupiah = (n) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR" }).format(n);

export default function Show({ order, foods }) {
  const { flash } = usePage().props;

  const { data, setData, post, processing, errors, reset } = useForm({
    food_id: foods?.[0]?.id ?? "",
    qty: 1,
  });

  const submit = (e) => {
    e.preventDefault();
    post(`/orders/${order.id}/items`, {
      onSuccess: () => reset("qty"),
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Head title={`Order #${order.id}`} />

      <div className="mx-auto max-w-5xl p-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-semibold">Order #{order.id}</h1>
            <div className="mt-1 text-sm text-gray-600">
              Meja: <b>{order.table.number}</b> • Status: <b>{order.status}</b>
            </div>
          </div>

          <div className="flex gap-2">
            <Link
              href={`/orders/${order.id}/receipt`}
              className="rounded-lg border bg-white px-4 py-2 text-sm font-medium text-gray-900"
              target="_blank"
              rel="noreferrer"
            >
              Cetak Receipt
            </Link>

            {order.status === "open" && (
              <button
                onClick={() => router.post(`/orders/${order.id}/close`)}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white"
              >
                Close Order
              </button>
            )}
          </div>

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

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border bg-white p-4">
            <h2 className="text-lg font-semibold">Items</h2>

            <div className="mt-3 space-y-2">
              {order.items.length === 0 && (
                <div className="text-sm text-gray-500">Belum ada item.</div>
              )}

              {order.items.map((it) => (
                <div key={it.id} className="flex items-center justify-between rounded-lg border p-3">
                  <div>
                    <div className="font-medium">{it.food_name}</div>
                    <div className="text-xs text-gray-600">
                      {it.qty} x {rupiah(it.price)}
                    </div>
                  </div>
                  <div className="font-semibold">{rupiah(it.subtotal)}</div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between border-t pt-3">
              <div className="text-sm text-gray-600">Total</div>
              <div className="text-lg font-semibold">{rupiah(order.total)}</div>
            </div>
          </div>

          <div className="rounded-xl border bg-white p-4">
            <h2 className="text-lg font-semibold">Tambah Item</h2>

            {order.status !== "open" ? (
              <div className="mt-3 text-sm text-gray-500">Order sudah ditutup.</div>
            ) : (
              <form onSubmit={submit} className="mt-4 space-y-3">
                <div>
                  <label className="block text-sm font-medium">Makanan</label>
                  <select
                    className="mt-1 w-full rounded-lg border p-2"
                    value={data.food_id}
                    onChange={(e) => setData("food_id", e.target.value)}
                  >
                    {foods.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.name} — {rupiah(f.price)}
                      </option>
                    ))}
                  </select>
                  {errors.food_id && <div className="mt-1 text-xs text-red-600">{errors.food_id}</div>}
                </div>

                <div>
                  <label className="block text-sm font-medium">Qty</label>
                  <input
                    type="number"
                    min="1"
                    className="mt-1 w-full rounded-lg border p-2"
                    value={data.qty}
                    onChange={(e) => setData("qty", e.target.value)}
                  />
                  {errors.qty && <div className="mt-1 text-xs text-red-600">{errors.qty}</div>}
                </div>

                <button
                  disabled={processing}
                  className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
                >
                  Tambah
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
