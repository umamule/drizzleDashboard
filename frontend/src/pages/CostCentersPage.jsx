import { useEffect, useState } from "react";
import API from "../api/api";
import CostCenterForm from "../forms/CostCenterForm";

export default function CostCentersPage() {
  const [rows, setRows] = useState([]);
  const [plants, setPlants] = useState([]);
  const [departments, setDepartments] = useState([]);

  const [showForm, setShowForm] = useState(false);
  const [editingRow, setEditingRow] = useState(null);

  // -------- load table --------

  const load = async () => {
    const res = await API.get("/cost-centers");
    setRows(res.data.data || []);
  };

  // -------- load masters once --------

  const loadMasters = async () => {
    const [p, d] = await Promise.all([
      API.get("/plants"),
      API.get("/departments"),
    ]);

    setPlants(p.data.data || []);
    setDepartments(d.data.data || []);
  };

  useEffect(() => {
    load();
    loadMasters();
  }, []);

  // -------- create --------

  const openCreate = () => {
    setEditingRow(null);
    setShowForm(true);
  };

  // -------- edit (GET BY ID) --------

  const openEdit = async (row) => {
    const res = await API.get(`/cost-centers/${row.id}`);
    setEditingRow(res.data.data);
    setShowForm(true);
  };

  const deleteRow = async (id) => {
    if (!window.confirm("Delete this cost center?")) return;
    await API.delete(`/cost-centers/${id}`);
    load();
  };

  return (
    <div className="page-container">

      <div className="page-header">
        <div>
          <h2>Cost Center Management</h2>
          <p>Manage all cost centers here</p>
        </div>

        <button className="btn-primary" onClick={openCreate}>
          + Create Cost Center
        </button>
      </div>

      <div className="table-card">
        <table className="data-table">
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
            {rows.map(c => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td>{c.costCenterName}</td>
                <td>{c.costCenterCode}</td>
                <td>{c.plant?.plantName}</td>
                <td>{c.department?.depName}</td>
                <td>{c.description}</td>

                <td className="action-cell">
                  <button className="btn-edit" onClick={() => openEdit(c)}>
                    Edit
                  </button>
                  <button className="btn-delete" onClick={() => deleteRow(c.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showForm && (
        <CostCenterForm
          plants={plants}
          departments={departments}
          initialData={editingRow}
          onSaved={load}
          onClose={() => setShowForm(false)}
        />
      )}

    </div>
  );
}
