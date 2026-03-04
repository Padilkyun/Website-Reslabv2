"use client";

import { useState } from 'react';

export default function ReturnApprovalForm({ peminjaman, onApprove }: any) {
  const [values, setValues] = useState<Record<number, number>>(() => {
    const init: Record<number, number> = {};
    peminjaman.items.forEach((it: any) => init[it.id] = Math.min(it.returnRequestedQuantity || 0, it.quantity));
    return init;
  });

  const setVal = (id: number, v: number) => setValues(prev => ({ ...prev, [id]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const approvals = Object.entries(values).map(([k, v]) => ({ itemId: parseInt(k), approveQuantity: v }));
    onApprove(approvals);
  };

  return (
    <form onSubmit={submit} className="space-y-2">
      {peminjaman.items.map((it: any) => (
        <div key={it.id} className="flex items-center gap-2">
          <div className="flex-1">{it.barang.name} (requested: {it.returnRequestedQuantity || 0})</div>
          <input type="number" min={0} max={it.returnRequestedQuantity || 0} value={values[it.id] ?? 0} onChange={(e) => setVal(it.id, Math.max(0, Math.min(it.returnRequestedQuantity || 0, parseInt(e.target.value || '0'))))} className="w-24 p-1 rounded text-black" />
        </div>
      ))}
      <div>
        <button className="bg-green-600 px-3 py-1 rounded text-white">Approve Returns</button>
      </div>
    </form>
  );
}
