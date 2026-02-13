import { useEffect, useState } from "react";
import API from "../api/api";

export default function DepartmentForm({ onClose, onSaved, initialData }) {
  const [plants, setPlants] = useState([]);

  const [form, setForm] = useState({
    plantId: "",
    depName: "",
    depCode: "",
    depDescription: "",
  });

  // -------- load plants --------

  useEffect(() => {
    document.body.style.overflow = "hidden";
    loadPlants();

    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  const loadPlants = async () => {
    const res = await API.get("/plants");
    setPlants(res.data.data || []);
  };

  // -------- edit prefill --------

  useEffect(() => {
    if (initialData) {
      setForm({
        plantId: initialData.plantId || "",
        depName: initialData.depName || "",
        depCode: initialData.depCode || "",
        depDescription: initialData.depDescription || "",
      });
    }
  }, [initialData]);

  // -------- safe change (no stale state bug) --------

  const change = (k, v) => {
    setForm(prev => ({
      ...prev,
      [k]: v
    }));
  };

  // -------- submit --------

  const submit = async () => {
    try {
      if (!form.plantId) return alert("Select Plant");
      if (!form.depName.trim()) return alert("Department Name required");

      const payload = {
        ...form,
        plantId: Number(form.plantId),
      };

      if (initialData) {
        // EDIT
        await API.put(`/departments/${initialData.id}`, payload);
      } else {
        // CREATE
        await API.post("/departments", payload);
      }

      onSaved();
      onClose();

    } catch (err) {
      alert(err.response?.data?.message || "Save failed");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card">

        <div className="modal-header">
          <h2>{initialData ? "Edit Department" : "Create Department"}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        {/* Plant Dropdown */}

        <div className="form-group">
          <label>Plant *</label>
          <select
            className="form-input"
            value={form.plantId}
            onChange={e => change("plantId", Number(e.target.value))}
          >
            <option value="">Select Plant</option>
            {plants.map(p => (
              <option key={p.id} value={p.id}>
                {p.plantName}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Department Name *</label>
          <input
            className="form-input"
            placeholder="Enter Department Name"
            value={form.depName}
            onChange={e => change("depName", e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Department Code</label>
          <input
            className="form-input"
            placeholder="Enter Department Code"
            value={form.depCode}
            onChange={e => change("depCode", e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            className="form-textarea"
            placeholder="Enter Description"
            value={form.depDescription}
            onChange={e => change("depDescription", e.target.value)}
          />
        </div>

        <div className="form-actions">
          <button className="btn-primary" onClick={submit}>
            {initialData ? "Update Department" : "Save Department"}
          </button>

          <button className="btn-secondary" onClick={onClose}>
            Cancel
          </button>
        </div>

      </div>
    </div>
  );
}
