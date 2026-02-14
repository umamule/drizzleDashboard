import { useEffect, useState } from "react";
import API from "../api/api";
import PlantForm from "../forms/PlantForm";

export default function PlantsPage() {
  const [plants, setPlants] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingPlant, setEditingPlant] = useState(null);

  // -------- load --------

  const loadPlants = async () => {
    const res = await API.get("/plants");
    setPlants(res.data.data || []);
  };

  useEffect(() => {
    loadPlants();
  }, []);

  // -------- create --------

  const openCreate = () => {
    setEditingPlant(null);
    setShowForm(true);
  };

  // -------- edit (GET BY ID) --------

  const openEdit = async (plant) => {
    const res = await API.get(`/plants/${plant.id}`);
    setEditingPlant(res.data.data);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingPlant(null);
  };

  // -------- delete --------

  const deletePlant = async (id) => {
    if (!window.confirm("Delete this plant?")) return;

    try {
      await API.delete(`/plants/${id}`);
      loadPlants();
    } catch (err) {
      alert(err.response?.data?.message || "Delete failed");
    }
  };

  return (
    <div className="page-container">

      {/* HEADER */}

      <div className="page-header">
        <div>
          <h2>Plant Management</h2>
          <p>Manage all plants here</p>
        </div>

        <button className="btn-primary" onClick={openCreate}>
          + Create Plant
        </button>
      </div>

      {/* SEARCH UI (frontend only for now) */}

      <input
        className="form-input"
        placeholder="Search by name, code, location..."
        style={{ marginBottom: 16, maxWidth: 320 }}
      />

      {/* TABLE */}

      <div className="table-card">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Plant Name</th>
              <th>Plant Code</th>
              <th>Location</th>
              <th>Description</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {plants.length === 0 && (
              <tr>
                <td colSpan="6">No plant found.</td>
              </tr>
            )}

            {plants.map(p => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.plantName}</td>
                <td>{p.plantCode}</td>
                <td>{p.plantLocation}</td>
                <td>{p.description}</td>

                <td className="action-cell">
                  <button
                    className="btn-edit"
                    onClick={() => openEdit(p)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn-delete"
                    onClick={() => deletePlant(p.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

          </tbody>
        </table>
      </div>

      {/* MODAL */}

      {showForm && (
        <PlantForm
          onClose={closeForm}
          onSaved={loadPlants}
          initialData={editingPlant}
        />
      )}

    </div>
  );
}
