import { useEffect, useState } from "react";
import API from "../api/api";
import DepartmentForm from "../forms/DepartmentForm";

export default function DepartmentsPage() {
  const [departments, setDepartments] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingDepartment, setEditingDepartment] = useState(null);

  // -------- load --------

  const loadDepartments = async () => {
    try {
      const res = await API.get("/departments");
      setDepartments(res.data.data || []);
    } catch (err) {
      alert("Failed to load departments");
    }
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  // -------- open create --------

  const openCreate = () => {
    setEditingDepartment(null);
    setShowForm(true);
  };

  // -------- open edit --------

  const openEdit = (dep) => {
    setEditingDepartment(dep);
    setShowForm(true);
  };

  // -------- close modal --------

  const closeForm = () => {
    setShowForm(false);
    setEditingDepartment(null);
  };

  // -------- delete --------

  const deleteDepartment = async (id) => {
    if (!window.confirm("Delete this department?")) return;

    try {
      await API.delete(`/departments/${id}`);
      loadDepartments();
    } catch (err) {
      alert(err.response?.data?.message || "Delete failed");
    }
  };

  return (
    <div>

      {/* HEADER */}

      <div className="page-header">
        <div>
          <h2>Department Management</h2>
          <p>Manage all departments here...</p>
        </div>

        <button className="btn-add" onClick={openCreate}>
          + Create Department
        </button>
      </div>

      {/* SEARCH (UI only for now) */}

      <input
        className="search-box"
        placeholder="Search department..."
      />

      {/* TABLE */}

      <table>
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

          {departments.length === 0 && (
            <tr>
              <td colSpan="6">No departments found.</td>
            </tr>
          )}

          {departments.map(d => (
            <tr key={d.id}>
              <td>{d.id}</td>
              <td>{d.depName}</td>
              <td>{d.depCode}</td>
              <td>{d.plant?.plantName}</td>
              <td>{d.depDescription}</td>

              <td>
                <button
                  className="btn-edit"
                  onClick={() => openEdit(d)}
                >
                  Edit
                </button>

                <button
                  className="btn-delete"
                  onClick={() => deleteDepartment(d.id)}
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
        <DepartmentForm
          onClose={closeForm}
          onSaved={loadDepartments}
          initialData={editingDepartment}
        />
      )}

    </div>
  );
}
