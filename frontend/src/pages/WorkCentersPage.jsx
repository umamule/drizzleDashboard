import { useEffect, useState } from "react";
import API from "../api/api";
import WorkCenterForm from "../forms/WorkCenterForm";


export default function WorkCentersPage() {
  const [rows, setRows] = useState([]);
  const [plants, setPlants] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [costCenters, setCostCenters] = useState([]);

  const [showForm, setShowForm] = useState(false);
  const [editingRow, setEditingRow] = useState(null);

  const load = async () => {
    const res = await API.get("/work-centers");
    setRows(res.data.data || []);
  };

  const loadMasters = async () => {
    const [p, d, c] = await Promise.all([
      API.get("/plants"),
      API.get("/departments"),
      API.get("/cost-centers"),
    ]);

    setPlants(p.data.data || []);
    setDepartments(d.data.data || []);
    setCostCenters(c.data.data || []);
  };

  useEffect(() => {
    load();
    loadMasters();
  }, []);

  const openCreate = () => {
    setEditingRow(null);
    setShowForm(true);
  };

  const openEdit = async (row) => {
    const res = await API.get(`/work-centers/${row.id}`);
    setEditingRow(res.data.data);
    setShowForm(true);
  };

  const deleteRow = async (id) => {
    if (!window.confirm("Delete this work center?")) return;
    await API.delete(`/work-centers/${id}`);
    load();
  };

  return (
    <div className="page-container">

      <div className="page-header">
        <div>
          <h2>Work Center Management</h2>
          <p>Manage all work centers here</p>
        </div>

        <button className="btn-primary" onClick={openCreate}>
          + Create Work Center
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
              <th>Cost Center</th>
              <th>Description</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {rows.map(w => (
              <tr key={w.id}>
                <td>{w.id}</td>
                <td>{w.workName}</td>
                <td>{w.workCode}</td>
                <td>{w.plant?.plantName}</td>
                <td>{w.department?.depName}</td>
                <td>{w.costCenter?.costCenterName}</td>
                <td>{w.workDescription}</td>

                <td className="action-cell">
                  <button className="btn-edit" onClick={() => openEdit(w)}>
                    Edit
                  </button>
                  <button className="btn-delete" onClick={() => deleteRow(w.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showForm && (
        <WorkCenterForm
          plants={plants}
          departments={departments}
          costCenters={costCenters}
          initialData={editingRow}
          onSaved={load}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
}
