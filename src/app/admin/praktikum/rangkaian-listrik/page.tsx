'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import PerTypeForm from '@/components/PerTypeForm';
import InlineSoftwareForm from '@/components/InlineSoftwareForm';

interface PraktikumModule {
  id: number;
  title: string;
  file?: string;
  praktikumType: string;
}

interface Registration {
  id: number;
  link: string;
}

interface SoftwareReq {
  id: number;
  name: string;
  link?: string;
  file?: string;
}

export default function AdminRangkaianListrik() {
  const [modules, setModules] = useState<PraktikumModule[]>([]);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      router.push('/admin/login');
      return;
    }
    fetchModules(token);
    fetchRegistrations(token);
  }, [router]);

  const fetchModules = async (token: string) => {
    const res = await fetch('/api/admin/praktikum?type=rangkaian-listrik', {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      const data = await res.json();
      setModules(data);
    }
  };

  const fetchRegistrations = async (token: string) => {
    const res = await fetch('/api/admin/registration?praktikumType=rangkaian-listrik', {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      const data = await res.json();
      setRegistrations(data);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure?')) return;
    const token = localStorage.getItem('adminToken');
    if (!token) return;

    const res = await fetch(`/api/admin/praktikum/${id}?praktikumType=rangkaian-listrik`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });

    if (res.ok) {
      fetchRegistrations(token);
    }
  };



  const handleDeleteRegistration = async (id: number) => {
    if (!confirm('Are you sure?')) return;
    const token = localStorage.getItem('adminToken');
    if (!token) return;

    const res = await fetch('/api/admin/registration', {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, praktikumType: 'rangkaian-listrik' })
    });

    if (res.ok) {
      fetchModules(token);
    }
  };

  const handleDeleteSoftware = async (id: number) => {
    if (!confirm('Are you sure?')) return;
    const token = localStorage.getItem('adminToken');
    if (!token) return;

    const res = await fetch(`/api/admin/software/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });

    if (res.ok) {
      fetchModules(token);
    }
  };



  return (
    <div className="min-h-screen bg-transparent text-white p-8">
      <h1 className="text-3xl font-bold mb-6">Rangkaian Listrik Modules</h1>

      {/* Add Module Form */}
      <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-4 mb-8 mb-8 mt-8">
        <h3 className="text-lg font-semibold mb-3 text-white">Add Module</h3>
        <PerTypeForm
          type="rangkaian-listrik"
          onCreated={() => {
            const token = localStorage.getItem('adminToken');
            if (token) fetchModules(token);
          }}
        />
      </div>

      {/* Modules List */}
      <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-4 mb-8 mt-8">
        <h2 className="text-2xl font-bold mb-4">Rangkaian Listrik Modules</h2>
        <table className="w-full text-white">
          <thead>
            <tr className="border-b border-white/20">
              <th className="text-left p-2">Title</th>
              <th className="text-left p-2">File</th>
              <th className="text-left p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {modules.map((module) => (
              <tr key={module.id} className="border-b border-white/10">
                <td className="p-2">{module.title}</td>
                <td className="p-2">
                  {module.file ? (
                    <a href={module.file} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 underline">Download</a>
                  ) : (
                    '-'
                  )}
                </td>
                <td className="p-2">
                  <button onClick={() => handleDelete(module.id)} className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded text-sm">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>





      {/* Registration Links List */}
      <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-4 mb-8 mt-8">
        <h2 className="text-2xl font-bold mb-4">Rangkaian Listrik Registration Links</h2>
        <table className="w-full text-white">
          <thead>
            <tr className="border-b border-white/20">
              <th className="text-left p-2">ID</th>
              <th className="text-left p-2">Registration Link</th>
              <th className="text-left p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {registrations.map((reg) => (
              <tr key={`reg-${reg.id}`} className="border-b border-white/10">
                <td className="p-2">{reg.id}</td>
                <td className="p-2">
                  <a href={reg.link} target="_blank" rel="noopener noreferrer" className="text-green-400 hover:text-green-300 underline">View Link</a>
                </td>
                <td className="p-2">
                  <button onClick={() => handleDeleteRegistration(reg.id)} className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded text-sm">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Software Requirements List */}
      <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-4">
        <h2 className="text-2xl font-bold mb-4">Rangkaian Listrik Software Requirements</h2>
        <InlineSoftwareForm type="rangkaian-listrik" />
      </div>
    </div>
  );
}
