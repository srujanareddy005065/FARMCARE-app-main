import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function Equipment() {
  const [listings, setListings] = useState([]);
  const [form, setForm] = useState({ name: '', type: '', pricePerDay: '', description: '' });
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => { fetchListings(); }, []);

  const fetchListings = async () => {
    const res = await api.get('/equipment');
    setListings(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await api.post('/equipment', { ...form, pricePerDay: parseFloat(form.pricePerDay) });
    setForm({ name: '', type: '', pricePerDay: '', description: '' });
    setShowForm(false);
    fetchListings();
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">🚜 Equipment Rental</h1>
          <p className="text-gray-500 mt-1">Rent farming equipment or list yours for others.</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="bg-green-700 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-800 transition">
          {showForm ? 'Cancel' : '+ List Equipment'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-green-200 p-6 mb-8 space-y-4">
          <h2 className="font-bold text-gray-700 mb-2">List Your Equipment</h2>
          <input type="text" placeholder="Equipment name (e.g. Tractor, Harvester)" required value={form.name}
            onChange={e => setForm({...form, name: e.target.value})}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-500" />
          <input type="text" placeholder="Type (e.g. Tillage, Irrigation, Harvesting)" required value={form.type}
            onChange={e => setForm({...form, type: e.target.value})}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-500" />
          <input type="number" step="0.01" placeholder="Price per day (₹)" required value={form.pricePerDay}
            onChange={e => setForm({...form, pricePerDay: e.target.value})}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-500" />
          <textarea placeholder="Description (brand, model, condition)" value={form.description}
            onChange={e => setForm({...form, description: e.target.value})}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-500 h-24" />
          <button type="submit" disabled={loading} className="w-full bg-green-700 text-white py-2 rounded-lg font-semibold hover:bg-green-800 disabled:opacity-50 transition">
            {loading ? 'Listing...' : 'List Equipment'}
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {listings.length === 0 ? (
          <p className="text-gray-500 col-span-2 text-center py-12">No equipment listed yet.</p>
        ) : listings.map(l => (
          <div key={l.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-gray-800">{l.name}</h3>
              <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full font-semibold">{l.type}</span>
            </div>
            <div className="text-sm text-gray-500 space-y-1">
              <p>💰 Rate: <span className="text-gray-700 font-medium">₹{l.pricePerDay}/day</span></p>
              {l.description && <p className="text-gray-600 mt-2">{l.description}</p>}
              <p className="text-xs text-gray-400 mt-2">Listed by {l.user?.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
