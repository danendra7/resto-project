import React from "react";
import { Head } from "@inertiajs/react";
import { router, usePage } from "@inertiajs/react";

const { auth } = usePage().props;
const roles = auth?.user?.roles ?? [];
const isPelayan = roles.includes("pelayan");


export default function Index({ tables }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Head title="Meja" />

      <div className="mx-auto max-w-5xl p-6">
        <h1 className="text-2xl font-semibold">Daftar Meja</h1>
        <p className="mt-1 text-sm text-gray-600">
          Status: Available / Occupied
        </p>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {tables.map((t) => (
            <div
              key={t.id}
              className="rounded-xl border bg-white p-4 shadow-sm"
            >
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
