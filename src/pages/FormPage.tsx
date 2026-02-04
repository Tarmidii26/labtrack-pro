import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { saveItem, getItems } from '../services/storage';
import type { Item } from '../types';

export default function FormPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  
  const defaultFormData = {
    id: crypto.randomUUID(),
    name: '',
    category: 'Equipment',
    quantity: 0,
    location: 'Lab A',
    material: 'Glass',
    image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=500',
    lastUpdated: new Date().toISOString().split('T')[0]
  };

  const [formData, setFormData] = useState<Item>(() => {
    if (id) {
      const existingItem = getItems().find((i) => i.id === id);
      if (existingItem) return existingItem;
    }
    return { ...defaultFormData };
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveItem(formData);
    navigate('/'); // Kembali ke dashboard setelah simpan
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold mb-6">{id ? 'Edit Item' : 'Add New Item'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Item Name</label>
            <input 
              required
              type="text" 
              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select
                className="w-full p-2 border rounded-lg"
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
              >
                <option>Equipment</option>
                <option>Chemical</option>
                <option>Glassware</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
              <input
                type="number"
                className="w-full p-2 border rounded-lg"
                value={formData.quantity}
                onChange={(e) => setFormData({...formData, quantity: Number(e.target.value)})}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
              <select
                className="w-full p-2 border rounded-lg"
                value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
              >
                <option>Lab A</option>
                <option>Lab B</option>
                <option>Lab C</option>
                <option>Storage Room</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Material</label>
              <select
                className="w-full p-2 border rounded-lg"
                value={formData.material}
                onChange={(e) => setFormData({...formData, material: e.target.value})}
              >
                <option>Glass</option>
                <option>Plastic</option>
                <option>Metal</option>
                <option>Ceramic</option>
              </select>
            </div>
          </div>

          <button type="submit" className="w-full bg-emerald-600 text-white py-3 rounded-lg font-bold hover:bg-emerald-700 transition">
            Save Item
          </button>
        </form>
      </div>
    </div>
  );
}