import React from 'react';
import { Edit2, Trash2, ExternalLink } from 'lucide-react';

const SiteRow = ({ site, setEditingId, setEditForm, handleDelete }) => (
    <tr className="hover:bg-gray-50">
        <td className="border p-3">
            <img src={site.image} alt={site.name} className="w-8 h-8 object-contain" />
        </td>
        <td className="border p-3">{site.name}</td>
        <td className="border p-3">
            <button onClick={() => window.open(site.url, '_blank')} className="text-blue-600 underline flex items-center gap-1">
                {site.url} <ExternalLink size={14} />
            </button>
        </td>
        <td className="border p-3">{site.score}</td>
        <td className="border p-3">
            <div className="flex gap-2">
                <button onClick={() => { setEditingId(site._id); setEditForm(site); }} className="bg-blue-500 text-white p-2 rounded">
                    <Edit2 size={14} />
                </button>
                <button onClick={() => handleDelete(site._id)} className="bg-red-500 text-white p-2 rounded">
                    <Trash2 size={14} />
                </button>
            </div>
        </td>
    </tr>
);

export default SiteRow;
