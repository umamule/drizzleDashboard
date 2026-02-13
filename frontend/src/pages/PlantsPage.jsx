import { useEffect, useState } from "react";
import API from "../api/api";
import PlantForm from "../forms/PlantForm";

export default function PlantsPage() {
  const [plants, setPlants] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingPlant, setEditingPlant] = useState(null);

  const loadPlants = async () => {
    const res = await API.get("/plants");
    setPlants(res.data.data || []);
  };

  useEffect(() => {
    loadPlants();
  }, []);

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

  // -------- open edit --------

  const openEdit = (plant) => {
    setEditingPlant(plant);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingPlant(null);
  };

  return (
    <div>

      <div className="page-header">
        <div>
          <h2>Plant Management</h2>
          <p>Manage all plants here...</p>
        </div>

        <button
          className="btn-add"
          onClick={() => setShowForm(true)}
        >
          + Create Plant
        </button>
      </div>

      <input
        className="search-box"
        placeholder="Search by name, code, location..."
      />

      <table>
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

              <td>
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
