import { useEffect, useState } from "react";
import API from "../api/api";
import WorkCenterForm from "../forms/WorkCenterForm";

export default function WorkCentersPage() {
  const [rows, setRows] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingRow, setEditingRow] = useState(null);

  // -------- load --------

  const load = async () => {
    try {
      const res = await API.get("/work-centers");
      setRows(res.data.data || []);
    } catch (err) {
      alert("Failed to load work centers");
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
    if (!window.confirm("Delete this work center?")) return;

    try {
      await API.delete(`/work-centers/${id}`);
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
          <h2>Work Center Management</h2>
          <p>Manage all work centers here...</p>
        </div>

        <button className="btn-add" onClick={openCreate}>
          + Create Work Center
        </button>
      </div>

      {/* SEARCH UI */}

      <input
        className="search-box"
        placeholder="Search work center..."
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
            <th>Cost Center</th>
            <th>Description</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {rows.length === 0 && (
            <tr>
              <td colSpan="8">No work centers found.</td>
            </tr>
          )}

          {rows.map(w => (
            <tr key={w.id}>
              <td>{w.id}</td>
              <td>{w.workName}</td>
              <td>{w.workCode}</td>
              <td>{w.plant?.plantName}</td>
              <td>{w.department?.depName}</td>
              <td>{w.costCenter?.costCenterName}</td>
              <td>{w.workDescription}</td>

              <td>
                <button
                  className="btn-edit"
                  onClick={() => openEdit(w)}
                >
                  Edit
                </button>

                <button
                  className="btn-delete"
                  onClick={() => deleteRow(w.id)}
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
        <WorkCenterForm
          onClose={closeForm}
          onSaved={load}
          initialData={editingRow}
        />
      )}

    </div>
  );
}
