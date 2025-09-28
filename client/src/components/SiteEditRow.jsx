import React from 'react';

const SiteEditRow = ({ editForm, setEditForm, handleUpdate, onCancel }) => (
  <tr className="hover:bg-gray-50">
    <td className="border p-3">
      <img src={editForm.image} alt={editForm.name} className="w-8 h-8 object-contain" />
    </td>
    <td className="border p-3">
      <input value={editForm.name} onChange={e => setEditForm({ ...editForm, name: e.target.value })} className="border rounded px-2 py-1 w-full" />
    </td>
    <td className="border p-3">
      <input value={editForm.url} onChange={e => setEditForm({ ...editForm, url: e.target.value })} className="border rounded px-2 py-1 w-full" />
    </td>
    <td className="border p-3">
      <input type="number" value={editForm.score} onChange={e => setEditForm({ ...editForm, score: Number(e.target.value) })} className="border rounded px-2 py-1 w-full" />
    </td>
    <td className="border p-3">
      <div className="flex gap-2">
        <button onClick={handleUpdate} className="bg-green-500 text-white px-2 py-1 rounded">Save</button>
        <button onClick={onCancel} className="bg-gray-500 text-white px-2 py-1 rounded">Cancel</button>
      </div>
    </td>
  </tr>
);

export default SiteEditRow;
