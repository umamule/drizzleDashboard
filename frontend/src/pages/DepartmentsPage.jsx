import { useEffect, useState } from "react";
import API from "../api/api";
import DepartmentForm from "../forms/DepartmentForm";


export default function DepartmentsPage() {
  const [departments, setDepartments] = useState([]);
  const [plants, setPlants] = useState([]);

  const [showForm, setShowForm] = useState(false);
  const [editingDepartment, setEditingDepartment] = useState(null);

  // -------- load table --------

  const loadDepartments = async () => {
    const res = await API.get("/departments");
    setDepartments(res.data.data || []);
  };

  // -------- load plants once --------

  const loadPlants = async () => {
    const res = await API.get("/plants");
    setPlants(res.data.data || []);
  };

  useEffect(() => {
    loadDepartments();
    loadPlants();
  }, []);

  // -------- create --------

  const openCreate = () => {
    setEditingDepartment(null);
    setShowForm(true);
  };

  // -------- edit (GET BY ID) --------

  const openEdit = async (dep) => {
    const res = await API.get(`/departments/${dep.id}`);
    setEditingDepartment(res.data.data);
    setShowForm(true);
  };

  const deleteDepartment = async (id) => {
    if (!window.confirm("Delete this department?")) return;
    await API.delete(`/departments/${id}`);
    loadDepartments();
  };

  return (
    <div className="page-container">

      <div className="page-header">
        <div>
          <h2>Department Management</h2>
          <p>Manage all departments here</p>
        </div>

        <button className="btn-primary" onClick={openCreate}>
          + Create Department
        </button>
      </div>

      <div className="table-card">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Department Name</th>
              <th>Code</th>
              <th>Plant</th>
              <th>Description</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {departments.map(d => (
              <tr key={d.id}>
                <td>{d.id}</td>
                <td>{d.depName}</td>
                <td>{d.depCode}</td>
                <td>{d.plant?.plantName}</td>
                <td>{d.depDescription}</td>

                <td className="action-cell">
                  <button className="btn-edit" onClick={() => openEdit(d)}>
                    Edit
                  </button>
                  <button className="btn-delete" onClick={() => deleteDepartment(d.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showForm && (
        <DepartmentForm
          plants={plants}
          initialData={editingDepartment}
          onSaved={loadDepartments}
          onClose={() => setShowForm(false)}
        />
      )}

    </div>
  );
}
