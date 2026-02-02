import { FlaskConical } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-emerald-600">
          <FlaskConical size={32} />
          <span className="text-xl font-bold text-gray-800">LabTrack Pro</span>
        </Link>
        <div className="flex gap-4">
          <Link to="/" className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-emerald-600">
            Dashboard
          </Link>
          <Link to="/add" className="px-4 py-2 text-sm font-medium bg-emerald-600 text-white rounded-lg hover:bg-emerald-700">
            + Add Item
          </Link>
        </div>
      </div>
    </nav>
  );
}