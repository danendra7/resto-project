import React, { useEffect } from "react";
import { Head, Link } from "@inertiajs/react";

const rupiah = (n) =>
    new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR" }).format(n);

export default function Receipt({ order }) {
    useEffect(() => {
        // optional auto print:
        // window.print();
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <Head title={`Receipt #${order.id}`} />

            <div className="mx-auto max-w-md rounded-xl border bg-white p-4">
                <div className="text-center">
                    <div className="text-lg font-semibold">RESTO</div>
                    <div className="text-xs text-gray-600">Receipt</div>
                </div>

                <div className="mt-4 text-sm">
                    <div className="flex justify-between">
                        <span>Order</span><b>#{order.id}</b>
                    </div>
                    <div className="flex justify-between">
                        <span>Meja</span><b>{order.table_number}</b>
                    </div>
                    <div className="flex justify-between">
                        <span>Status</span><b>{order.status}</b>
                    </div>
                </div>

                <div className="my-4 border-t border-dashed" />

                <div className="space-y-2 text-sm">
                    {order.items.map((it, idx) => (
                        <div key={idx} className="flex justify-between">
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

                <div className="my-4 border-t border-dashed" />

                <div className="flex justify-between text-sm">
                    <span>Total</span>
                    <b>{rupiah(order.total)}</b>
                </div>

                <div className="mt-6 flex gap-2 print:hidden">
                    <button
                        onClick={() => window.print()}
                        className="w-full rounded-lg bg-black px-3 py-2 text-sm font-medium text-white"
                    >
                        Print
                    </button>
                    <Link
                        href={`/orders/${order.id}`}
                        className="w-full rounded-lg border px-3 py-2 text-center text-sm font-medium"
                    >
                        Back
                    </Link>
                </div>
            </div>
        </div>
    );
}
