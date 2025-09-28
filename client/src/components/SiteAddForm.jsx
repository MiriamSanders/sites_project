import React, { useState } from 'react';

const defaultState = { name: '', url: '', image: '', score: '' };

const SiteAddForm = ({ onAdd, onCancel }) => {
  const [form, setForm] = useState(defaultState);

  const submit = () => {
    onAdd(form);
    setForm(defaultState);
    onCancel();
  };

  return (
    <div className="bg-gray-50 p-4 rounded mb-6">
      <div className="grid grid-cols-2 gap-4 mb-4">
        <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="border rounded px-3 py-2" />
        <input placeholder="URL" value={form.url} onChange={e => setForm({ ...form, url: e.target.value })} className="border rounded px-3 py-2" />
        <input placeholder="Image URL" value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} className="border rounded px-3 py-2" />
        <input placeholder="Score" type="number" value={form.score} onChange={e => setForm({ ...form, score: e.target.value })} className="border rounded px-3 py-2" />
      </div>
      <div className="flex gap-2">
        <button onClick={submit} className="bg-blue-500 text-white px-4 py-2 rounded">Add</button>
        <button onClick={onCancel} className="bg-gray-500 text-white px-4 py-2 rounded">Cancel</button>
      </div>
    </div>
  );
};

export default SiteAddForm;
