import React, { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import SiteTable from './SiteTable';
import SiteAddForm from './SiteAddForm';

const API_BASE = 'http://localhost:3000';

const Sites = () => {
  const [websites, setWebsites] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [showAddForm, setShowAddForm] = useState(false);

  const fetchWebsites = async () => {
    try {
      const response = await fetch(`${API_BASE}/sites`);
      const data = await response.json();
      setWebsites(data);
    } catch (err) {
      setWebsites([
        { _id: '1', name: 'GitHub', url: 'https://github.com', image: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png', score: 4 },
        { _id: '2', name: 'Stack Overflow', url: 'https://stackoverflow.com', image: 'https://cdn.sstatic.net/Sites/stackoverflow/Img/apple-touch-icon.png', score: 7 }
      ]);
    }
  };

  useEffect(() => { fetchWebsites(); }, []);

  const handleAdd = async newWebsite => {
    if (!newWebsite.name || !newWebsite.url) return;
    try {
      await fetch(`${API_BASE}/sites`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...newWebsite, score: Number(newWebsite.score) })
      });
      fetchWebsites();
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdate = async () => {
    try {
      await fetch(`${API_BASE}/sites/${editingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm)
      });
      fetchWebsites();
      setEditingId(null);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async id => {
    if (!confirm('Delete this website?')) return;
    try {
      await fetch(`${API_BASE}/sites/${id}`, { method: 'DELETE' });
      fetchWebsites();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">Websites</h1>
            <button onClick={() => setShowAddForm(true)} className="bg-green-500 text-white px-4 py-2 rounded flex items-center gap-2">
              <Plus size={16} /> Add Website
            </button>
          </div>
          {showAddForm && (
            <SiteAddForm
              onAdd={handleAdd}
              onCancel={() => setShowAddForm(false)}
            />
          )}
          <SiteTable
            websites={websites}
            editingId={editingId}
            editForm={editForm}
            setEditingId={setEditingId}
            setEditForm={setEditForm}
            handleUpdate={handleUpdate}
            handleDelete={handleDelete}
          />
        </div>
      </div>
    </div>
  );
};

export default Sites;
