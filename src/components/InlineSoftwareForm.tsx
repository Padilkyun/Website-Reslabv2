"use client";

import { useState } from 'react';
import toast from 'react-hot-toast';

interface Props {
  type: string;
  onAdded?: () => void;
}

export default function InlineSoftwareForm({ type, onAdded }: Props) {
  const [name, setName] = useState('');
  const [link, setLink] = useState('');
  const [fileData, setFileData] = useState('');
  const [loading, setLoading] = useState(false);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => setFileData(reader.result as string);
    reader.readAsDataURL(f);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    setLoading(true);
    try {
      const token = localStorage.getItem('adminToken');
      const res = await fetch('/api/admin/software', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ name, link, file: fileData, praktikumType: type })
      });
      if (res.ok) {
        setName(''); setLink(''); setFileData(''); onAdded?.();
        toast.success('Software added successfully');
      } else {
        toast.error('Failed to add software');
      }
    } catch (err) {
      console.error(err);
      toast.error('Error adding software');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="mt-2">
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Software name" className="p-1 rounded bg-black/20 text-white mr-2" required />
      <input value={link} onChange={e => setLink(e.target.value)} placeholder="Link (optional)" className="p-1 rounded bg-black/20 text-white mr-2" />
      <input type="file" accept="*/*" onChange={onFileChange} className="mr-2" />
      <button disabled={loading} className="bg-green-500 text-white px-2 py-1 rounded">{loading ? 'Adding...' : 'Add'}</button>
    </form>
  );
}
