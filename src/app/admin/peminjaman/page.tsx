'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import ReturnApprovalForm from '@/components/ReturnApprovalForm';
import toast from 'react-hot-toast';

interface AlasanModalProps {
  alasan: string;
  onClose: () => void;
}

const AlasanModal: React.FC<AlasanModalProps> = ({ alasan, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl max-w-md w-full mx-4">
        <h3 className="text-xl font-bold mb-4">Detail Alasan</h3>
        <p className="text-gray-800 mb-4">{alasan}</p>
        <button
          onClick={onClose}
          className="bg-orange-500 text-white px-4 py-2 rounded font-semibold hover:bg-orange-600"
        >
          Tutup
        </button>
      </div>
    </div>
  );
};

interface RejectionModalProps {
  onSubmit: (reason: string) => void;
  onClose: () => void;
}

const RejectionModal: React.FC<RejectionModalProps> = ({ onSubmit, onClose }) => {
  const [reason, setReason] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reason.trim()) {
      onSubmit(reason);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl max-w-md w-full mx-4">
        <h3 className="text-xl font-bold mb-4">Alasan Penolakan</h3>
        <form onSubmit={handleSubmit}>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg mb-4"
            placeholder="Masukkan alasan penolakan..."
            rows={4}
            required
          />
          <div className="flex gap-2">
            <button
              type="submit"
              className="bg-red-500 text-white px-4 py-2 rounded font-semibold hover:bg-red-600"
            >
              Tolak
            </button>
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-500 text-white px-4 py-2 rounded font-semibold hover:bg-gray-600"
            >
              Batal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface Peminjaman {
  id: number;
  status: string;
  alasan?: string;
  rejectionReason?: string;
  createdAt: string;
  user: {
    nama: string;
    angkatan: string;
    email: string;
  };
  items: {
    id: number;
    barang: {
      name: string;
    };
    quantity: number;
    returnRequestedQuantity?: number;
    returnedQuantity?: number;
  }[];
}

export default function AdminPeminjaman() {
  const [peminjaman, setPeminjaman] = useState<Peminjaman[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const [selectedAlasan, setSelectedAlasan] = useState<string | null>(null);
  const [showRejectionModal, setShowRejectionModal] = useState(false);
  const [rejectionId, setRejectionId] = useState<number | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      router.push('/admin/login');
      return;
    }
    fetchPeminjaman();
  }, []);

  const fetchPeminjaman = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const res = await fetch('/api/admin/peminjaman', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        setPeminjaman(data);
      }
    } catch (error) {
      console.error('Error fetching peminjaman:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: number, status: string, rejectionReason?: string) => {
    const token = localStorage.getItem('adminToken');
    try {
      const res = await fetch('/api/admin/peminjaman', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ id, status, rejectionReason })
      });

      if (res.ok) {
        toast.success('Status updated successfully');
        fetchPeminjaman();
      } else {
        toast.error('Failed to update status');
      }
    } catch (error) {
      toast.error('Error updating status');
    }
  };

  const handleReject = (id: number) => {
    setRejectionId(id);
    setShowRejectionModal(true);
  };

  const handleRejectionSubmit = (reason: string) => {
    if (rejectionId) {
      updateStatus(rejectionId, 'rejected', reason);
    }
  };

  const approveReturns = async (id: number, approvals: { itemId: number; approveQuantity: number }[]) => {
    const token = localStorage.getItem('adminToken');
    try {
      const res = await fetch('/api/admin/peminjaman', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ id, returnApprovals: approvals })
      });
      if (res.ok) {
        toast.success('Returns approved successfully');
        fetchPeminjaman();
      } else {
        toast.error('Failed to approve returns');
      }
    } catch (e) {
      toast.error('Error approving returns');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent text-white p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Manage Peminjaman</h1>

        <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-6">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-2">User</th>
                <th className="text-left py-2">Items</th>
                <th className="text-left py-2">Alasan</th>
                <th className="text-left py-2">Date</th>
                <th className="text-left py-2">Status</th>
                <th className="text-left py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {peminjaman.map((item) => (
                <tr key={item.id} className="border-b border-gray-700">
                  <td className="py-2">
                    <div>
                      <div className="font-semibold">{item.user.nama}</div>
                      <div className="text-sm text-gray-400">{item.user.email}</div>
                      <div className="text-sm text-gray-400">Angkatan: {item.user.angkatan}</div>
                    </div>
                  </td>
                  <td className="py-2">
                    {item.items.map((i, index) => (
                      <div key={index} className="text-sm mb-1">
                        {i.barang.name} x {i.quantity}
                        { (i.returnRequestedQuantity ?? 0) > 0 && (
                          <div className="text-yellow-300 text-sm">Return requested: {i.returnRequestedQuantity}</div>
                        )}
                        { (i.returnedQuantity ?? 0) > 0 && (
                          <div className="text-green-300 text-sm">Returned: {i.returnedQuantity}</div>
                        )}
                      </div>
                    ))}
                  </td>
                  <td className="py-2">
                    {item.alasan ? (
                      <button
                        onClick={() => setSelectedAlasan(item.alasan!)}
                        className="bg-blue-500 hover:bg-blue-700 px-3 py-1 rounded text-sm"
                      >
                        Lihat Alasan
                      </button>
                    ) : (
                      '-'
                    )}
                  </td>
                  <td className="py-2">{new Date(item.createdAt).toLocaleDateString('id-ID')}</td>
                  <td className="py-2">
                    <span
                      className={`px-2 py-1 rounded text-sm ${
                        item.status === 'approved'
                          ? 'bg-green-600'
                          : item.status === 'rejected'
                          ? 'bg-red-600'
                          : item.status === 'returned'
                          ? 'bg-blue-600'
                          : item.status === 'partially_returned'
                          ? 'bg-purple-600'
                          : item.status === 'return_approved'
                          ? 'bg-green-700'
                          : 'bg-yellow-600'
                      }`}
                    >
                      {item.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="py-2">
                    <div className="flex flex-wrap gap-2">
                      {item.status === 'pending' && (
                        <>
                          <button
                            onClick={() => updateStatus(item.id, 'verified')}
                            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 shadow-sm"
                          >
                            ✓ Verify
                          </button>
                          <button
                            onClick={() => handleReject(item.id)}
                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 shadow-sm"
                          >
                            ✗ Reject
                          </button>
                        </>
                      )}

                      {item.status === 'verified' && (
                        <>
                          <button
                            onClick={() => updateStatus(item.id, 'approved')}
                            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 shadow-sm"
                          >
                            ✓ Approve
                          </button>
                          <button
                            onClick={() => handleReject(item.id)}
                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 shadow-sm"
                          >
                            ✗ Reject
                          </button>
                        </>
                      )}

                      {item.status === 'return_requested' && item.items.some(i => (i.returnRequestedQuantity ?? 0) > 0) && (
                        <>
                          <button
                            onClick={() => updateStatus(item.id, 'return_verified')}
                            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 shadow-sm"
                          >
                            ✓ Verify Return
                          </button>
                          <button
                            onClick={() => updateStatus(item.id, 'return_rejected')}
                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 shadow-sm"
                          >
                            ✗ Reject Return
                          </button>
                        </>
                      )}

                      {item.status === 'return_verified' && (
                        <div className="w-full">
                          <ReturnApprovalForm peminjaman={item} onApprove={(approvals: { itemId:number; approveQuantity:number }[]) => approveReturns(item.id, approvals)} />
                          <button
                            onClick={() => updateStatus(item.id, 'return_approved')}
                            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 shadow-sm mr-2"
                          >
                            ✓ Approve Return Request
                          </button>
                          <button
                            onClick={() => updateStatus(item.id, 'return_rejected')}
                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 shadow-sm"
                          >
                            ✗ Reject Return
                          </button>
                        </div>
                      )}

                      {item.status === 'return_approved' && (
                        <span className="text-green-400 text-sm font-medium">✓ Return Approved</span>
                      )}

                      {item.status === 'approved' && (
                        <span className="text-green-400 text-sm font-medium">✓ Approved</span>
                      )}

                      {item.status === 'rejected' && (
                        <span className="text-red-400 text-sm font-medium">✗ Rejected</span>
                      )}

                      {item.status === 'returned' && (
                        <span className="text-blue-400 text-sm font-medium">↩ Returned</span>
                      )}

                      {item.status === 'partially_returned' && (
                        <span className="text-yellow-400 text-sm font-medium">↩ Partial Return</span>
                      )}

                      {item.status === 'return_rejected' && (
                        <span className="text-red-400 text-sm font-medium">✗ Return Rejected</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {selectedAlasan && (
          <AlasanModal alasan={selectedAlasan} onClose={() => setSelectedAlasan(null)} />
        )}

        {showRejectionModal && (
          <RejectionModal
            onSubmit={(reason) => {
              handleRejectionSubmit(reason);
              setShowRejectionModal(false);
              setRejectionId(null);
            }}
            onClose={() => {
              setShowRejectionModal(false);
              setRejectionId(null);
            }}
          />
        )}
      </div>
    </div>
  );
}
