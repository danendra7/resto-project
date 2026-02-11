import React from "react";
import { Head, Link } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

function StatCard({ title, value }) {
    return (
        <div className="rounded-xl border bg-white p-4 shadow-sm">
            <div className="text-sm text-gray-600">{title}</div>
            <div className="mt-2 text-2xl font-semibold">{value}</div>
        </div>
    );
}

export default function Dashboard({
    total_tables,
    available_tables,
    open_orders,
    active_foods,
}) {
    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-semibold">Dashboard</h2>}>
            <Head title="Dashboard" />

            <div className="mx-auto max-w-6xl p-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <StatCard title="Total Meja" value={total_tables} />
                    <StatCard title="Meja Available" value={available_tables} />
                    <StatCard title="Order Open" value={open_orders} />
                    <StatCard title="Menu Aktif" value={active_foods} />
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
