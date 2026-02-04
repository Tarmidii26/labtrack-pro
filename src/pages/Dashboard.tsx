import { useState, useMemo } from 'react';
import { getItems, deleteItem } from '../services/storage';
import type { Item } from '../types';
import { Trash2, Edit, Box, MapPin, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const [items, setItems] = useState<Item[]>(() => getItems());
  const [searchTerm, setSearchTerm] = useState('');

  const filteredItems = useMemo(() => {
    return items.filter(item =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [items, searchTerm]);

  const handleDelete = (id: string) => {
    if (confirm('Yakin mau hapus data ini?')) {
      deleteItem(id);
      setItems(getItems());
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Inventory Overview</h1>
        <p className="text-gray-500">Manage your laboratory assets and supplies.</p>
        <div className="mt-4 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search by name or category..."
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div key={item.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition">
            <div className="h-48 overflow-hidden relative">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              <span className="absolute top-3 left-3 bg-gray-900/80 text-white text-xs px-2 py-1 rounded">
                {item.category}
              </span>
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold text-gray-800 mb-1">{item.name}</h3>
              <div className="space-y-2 mt-4 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Box size={16} className="text-emerald-500" />
                  <span>Quantity: <b>{item.quantity}</b></span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-emerald-500" />
                  <span>{item.location}</span>
                </div>
              </div>
              <div className="mt-6 flex justify-between items-center pt-4 border-t border-gray-100">
                <span className="text-xs text-gray-400">Updated: {item.lastUpdated}</span>
                <div className="flex gap-2">
                  <Link to={`/edit/${item.id}`} className="p-2 text-gray-400 hover:text-emerald-600">
                    <Edit size={18} />
                  </Link>
                  <button onClick={() => handleDelete(item.id)} className="p-2 text-gray-400 hover:text-red-500">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}