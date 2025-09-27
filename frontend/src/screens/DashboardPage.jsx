import React, { useEffect, useState } from 'react';
import config from '../constants.js';

const DashboardPage = ({ user, onLogout, manifest }) => {
  const [chimps, setChimps] = useState([]);
  const [newChimp, setNewChimp] = useState({ name: '', age: '', bio: '' });
  const [isLoading, setIsLoading] = useState(true);

  const loadChimps = async () => {
    setIsLoading(true);
    try {
      const response = await manifest.from('Chimp').find({ 
        include: ['registeredBy'],
        sort: { createdAt: 'desc' } 
      });
      setChimps(response.data);
    } catch (error) {
      console.error('Failed to load chimps:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadChimps();
  }, []);

  const handleCreateChimp = async (e) => {
    e.preventDefault();
    if (!newChimp.name) return; // Basic validation
    try {
      const createdChimp = await manifest.from('Chimp').create({ ...newChimp, age: parseInt(newChimp.age, 10) || 0 });
      // Refetch to get the newly created item with its relationships
      await loadChimps();
      setNewChimp({ name: '', age: '', bio: '' });
    } catch (error) {
      console.error('Failed to create chimp:', error);
      alert('Could not create chimp. Check console for details.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Chimp Tracker Dashboard</h1>
            <p className="text-sm text-gray-500">Welcome, {user.name} ({user.role})!</p>
          </div>
          <div className="space-x-3">
            <a 
              href={`${config.BACKEND_URL}/admin`} 
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition"
            >
              Admin Panel
            </a>
            <button 
              onClick={onLogout}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 transition"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Register a New Chimp</h2>
          <form onSubmit={handleCreateChimp} className="space-y-4">
            <input
              type="text"
              placeholder="Chimp's Name"
              value={newChimp.name}
              onChange={(e) => setNewChimp({...newChimp, name: e.target.value})}
              className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              required
            />
            <input
              type="number"
              placeholder="Age (approximate)"
              value={newChimp.age}
              onChange={(e) => setNewChimp({...newChimp, age: e.target.value})}
              className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
            />
            <textarea
              placeholder="Biography & Notes"
              value={newChimp.bio}
              onChange={(e) => setNewChimp({...newChimp, bio: e.target.value})}
              className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              rows="3"
            />
            <button type="submit" className="px-5 py-2 bg-blue-600 text-white font-semibold rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              Register Chimp
            </button>
          </form>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Registered Chimpanzees</h2>
          {isLoading ? (
            <p className="text-gray-500">Loading chimps...</p>
          ) : chimps.length === 0 ? (
            <p className="text-gray-500 bg-white p-6 rounded-lg shadow-md">No chimps registered yet. Be the first to add one!</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {chimps.map(chimp => (
                <div key={chimp.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="p-5">
                    <h3 className="font-bold text-lg text-gray-900">{chimp.name}</h3>
                    <p className="text-sm text-gray-600">Age: {chimp.age || 'Unknown'}</p>
                    <p className="mt-2 text-gray-700 text-sm">{chimp.bio}</p>
                    <p className="mt-3 text-xs text-gray-400">Registered by: {chimp.registeredBy?.name || 'Unknown'}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
