'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

interface Category {
  id: number;
  name: string;
}

interface Barang {
  id: number;
  name: string;
  image: string;
  quantity: number;
  category: Category;
}

export default function AdminBarang() {
  const [barang, setBarang] = useState<Barang[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingBarang, setEditingBarang] = useState<Barang | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    image: '',
    quantity: '',
    categoryId: ''
  });
  const [newCategoryName, setNewCategoryName] = useState('');
  const [deleteItem, setDeleteItem] = useState<Barang | null>(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      router.push('/admin/login');
      return;
    }
    fetchBarang();
    fetchCategories();
  }, []);

  const fetchBarang = async () => {
    try {
      const res = await fetch('/api/admin/barang');
      if (res.ok) {
        const data = await res.json();
        setBarang(data);
      }
    } catch (error) {
      console.error('Error fetching barang:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await fetch('/api/admin/categories');
      if (res.ok) {
        const data = await res.json();
        setCategories(data);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('adminToken');
    const url = editingBarang ? `/api/admin/barang/${editingBarang.id}` : '/api/admin/barang';
    const method = editingBarang ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          ...formData,
          quantity: parseInt(formData.quantity)
        })
      });

      if (res.ok) {
        toast.success('Barang saved successfully');
        fetchBarang();
        setShowForm(false);
        setEditingBarang(null);
        setFormData({ name: '', image: '', quantity: '', categoryId: '' });
      } else {
        toast.error('Failed to save barang');
      }
    } catch (error) {
      toast.error('Error saving barang');
    }
  };

  const handleEdit = (item: Barang) => {
    setEditingBarang(item);
    setFormData({
      name: item.name,
      image: item.image,
      quantity: item.quantity.toString(),
      categoryId: item.category.id.toString()
    });
    setShowForm(true);
  };

  const handleDelete = async () => {
    if (!deleteItem) return;

    const token = localStorage.getItem('adminToken');
    try {
      const res = await fetch(`/api/admin/barang/${deleteItem.id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (res.ok) {
        toast.success('Barang deleted successfully');
        fetchBarang();
        setDeleteItem(null);
      } else {
        toast.error('Failed to delete barang');
      }
    } catch (error) {
      toast.error('Error deleting barang');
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
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Manage Barang</h1>
          <button
            onClick={() => setShowForm(true)}
            className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded hover:shadow-lg hover:shadow-orange-500/20 transition-all duration-300"
          >
            Add Barang
          </button>
        </div>

        <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-6">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-2">Name</th>
                <th className="text-left py-2">Category</th>
                <th className="text-left py-2">Quantity</th>
                <th className="text-left py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {barang.map((item) => (
                <tr key={item.id} className="border-b border-gray-700">
                  <td className="py-2">{item.name}</td>
                  <td className="py-2">{item.category.name}</td>
                  <td className="py-2">{item.quantity}</td>
                  <td className="py-2">
                    <button
                      onClick={() => handleEdit(item)}
                      className="bg-yellow-600 hover:bg-yellow-700 px-3 py-1 rounded mr-2"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => setDeleteItem(item)}
                      className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-6 w-full max-w-md">
              <h2 className="text-xl font-bold mb-4">
                {editingBarang ? 'Edit Barang' : 'Add Barang'}
              </h2>
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label className="block mb-2">Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full p-2 bg-gray-700 rounded"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="block mb-2">Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const data = await new Promise<string>((resolve, reject) => {
                        const reader = new FileReader();
                        reader.onload = () => resolve(reader.result as string);
                        reader.onerror = reject;
                        reader.readAsDataURL(file);
                      });
                      setFormData({ ...formData, image: data });
                    }}
                    className="w-full p-2 bg-gray-700 rounded"
                  />
                </div>
                <div className="mb-4">
                  <label className="block mb-2">Quantity</label>
                  <input
                    type="number"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    className="w-full p-2 bg-gray-700 rounded"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="block mb-2">Category</label>
                  <select
                    value={formData.categoryId}
                    onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                    className="w-full p-2 bg-gray-700 rounded"
                    required
                  >
                    <option value="">Select Category</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                  <div className="mt-2 flex gap-2">
                    <input
                      type="text"
                      placeholder="New category name"
                      value={newCategoryName}
                      onChange={(e) => setNewCategoryName(e.target.value)}
                      className="p-2 bg-gray-700 rounded flex-1"
                    />
                    <button
                      type="button"
                      onClick={async () => {
                        if (!newCategoryName.trim()) return;
                        const token = localStorage.getItem('adminToken');
                        const res = await fetch('/api/admin/categories', {
                          method: 'POST',
                          headers: {
                            'Content-Type': 'application/json',
                            Authorization: `Bearer ${token}`
                          },
                          body: JSON.stringify({ name: newCategoryName })
                        });
                        if (res.ok) {
                          toast.success('Category added successfully');
                          setNewCategoryName('');
                          fetchCategories();
                        } else {
                          toast.error('Failed to add category');
                        }
                      }}
                      className="bg-green-600 hover:bg-green-700 px-3 py-1 rounded"
                    >
                      Add
                    </button>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded hover:shadow-lg hover:shadow-orange-500/20 transition-all duration-300"
                  >
                    {editingBarang ? 'Update' : 'Add'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setEditingBarang(null);
                      setFormData({ name: '', image: '', quantity: '', categoryId: '' });
                    }}
                    className="bg-gray-600 hover:bg-gray-700 px-4 py-2 rounded"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {deleteItem && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-6 w-full max-w-md">
              <h2 className="text-xl font-bold mb-4">Confirm Delete</h2>
              <p className="mb-4">Are you sure you want to delete "{deleteItem.name}"?</p>
              <div className="flex gap-2">
                <button
                  onClick={handleDelete}
                  className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded hover:shadow-lg hover:shadow-red-500/20 transition-all duration-300"
                >
                  Delete
                </button>
                <button
                  onClick={() => setDeleteItem(null)}
                  className="bg-gray-600 hover:bg-gray-700 px-4 py-2 rounded"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
