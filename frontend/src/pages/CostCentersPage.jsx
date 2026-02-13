import { useEffect, useState } from "react";
import API from "../api/api";
import CostCenterForm from "../forms/CostCenterForm";

export default function CostCentersPage() {
  const [rows, setRows] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingRow, setEditingRow] = useState(null);

  // -------- load --------

  const load = async () => {
    try {
      const res = await API.get("/cost-centers");
      setRows(res.data.data || []);
    } catch (err) {
      alert("Failed to load cost centers");
    }
  };

  useEffect(() => {
    load();
  }, []);

  // -------- open create --------

  const openCreate = () => {
    setEditingRow(null);
    setShowForm(true);
  };

  // -------- open edit --------

  const openEdit = (row) => {
    setEditingRow(row);
    setShowForm(true);
  };

  // -------- close --------

  const closeForm = () => {
    setShowForm(false);
    setEditingRow(null);
  };

  // -------- delete --------

  const deleteRow = async (id) => {
    if (!window.confirm("Delete this cost center?")) return;

    try {
      await API.delete(`/cost-centers/${id}`);
      load();
    } catch (err) {
      alert(err.response?.data?.message || "Delete failed");
    }
  };

  return (
    <div>

      {/* HEADER */}

      <div className="page-header">
        <div>
          <h2>Cost Center Management</h2>
          <p>Manage all cost centers here...</p>
        </div>

        <button className="btn-add" onClick={openCreate}>
          + Create Cost Center
        </button>
      </div>

      {/* SEARCH UI */}

      <input
        className="search-box"
        placeholder="Search cost center..."
      />

      {/* TABLE */}

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Code</th>
            <th>Plant</th>
            <th>Department</th>
            <th>Description</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {rows.length === 0 && (
            <tr>
              <td colSpan="7">No cost centers found.</td>
            </tr>
          )}

          {rows.map(c => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.costCenterName}</td>
              <td>{c.costCenterCode}</td>
              <td>{c.plant?.plantName}</td>
              <td>{c.department?.depName}</td>
              <td>{c.description}</td>

              <td>
                <button
                  className="btn-edit"
                  onClick={() => openEdit(c)}
                >
                  Edit
                </button>

                <button
                  className="btn-delete"
                  onClick={() => deleteRow(c.id)}
                >
                  Delete
                </button>
              </td>

            </tr>
          ))}

        </tbody>
      </table>

      {/* MODAL */}

      {showForm && (
        <CostCenterForm
          onClose={closeForm}
          onSaved={load}
          initialData={editingRow}
        />
      )}

    </div>
  );
}
