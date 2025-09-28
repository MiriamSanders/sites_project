import React from 'react';
import SiteTableHeader from './SiteTableHeader';
import SiteRow from './SiteRow';
import SiteEditRow from './SiteEditRow';

const SiteTable = ({
  websites,
  editingId,
  editForm,
  setEditingId,
  setEditForm,
  handleUpdate,
  handleDelete,
}) => (
  <table className="w-full border-collapse border">
    <SiteTableHeader />
    <tbody>
      {websites.map(site =>
        editingId === site._id ? (
          <SiteEditRow
            key={site._id}
            editForm={editForm}
            setEditForm={setEditForm}
            handleUpdate={handleUpdate}
            onCancel={() => setEditingId(null)}
          />
        ) : (
          <SiteRow
            key={site._id}
            site={site}
            setEditingId={setEditingId}
            setEditForm={setEditForm}
            handleDelete={handleDelete}
          />
        )
      )}
    </tbody>
  </table>
);

export default SiteTable;
