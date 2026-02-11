import React from "react";

export default function FoodForm({
  data,
  setData,
  errors,
  processing,
  onSubmit,
  submitLabel,
}) {
  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-4">
      <div>
        <label className="block text-sm font-medium">Nama</label>
        <input
          className="mt-1 w-full rounded-lg border p-2"
          value={data.name}
          onChange={(e) => setData("name", e.target.value)}
        />
        {errors.name && (
          <div className="mt-1 text-xs text-red-600">{errors.name}</div>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium">Harga (Rp)</label>
        <input
          type="number"
          className="mt-1 w-full rounded-lg border p-2"
          value={data.price ?? ""}                 
          placeholder="contoh: 10000"              
          onChange={(e) =>
            setData(
              "price",
              e.target.value === "" ? "" : Number(e.target.value)
            )
          }
        />
        {errors.price && (
          <div className="mt-1 text-xs text-red-600">{errors.price}</div>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium">Status</label>
        <select
          className="mt-1 w-full rounded-lg border p-2"
          value={data.is_active ? "1" : "0"}
          onChange={(e) => setData("is_active", e.target.value === "1")}
        >
          <option value="1">Active</option>
          <option value="0">Inactive</option>
        </select>
        {errors.is_active && (
          <div className="mt-1 text-xs text-red-600">{errors.is_active}</div>
        )}
      </div>

      <button
        disabled={processing}
        className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
      >
        {submitLabel}
      </button>
    </form>
  );
}
