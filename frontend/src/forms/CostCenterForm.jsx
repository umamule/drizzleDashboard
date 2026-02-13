import { useEffect, useState } from "react";
import API from "../api/api";

export default function CostCenterForm({ onClose, onSaved, initialData }) {
  const [plants, setPlants] = useState([]);
  const [departments, setDepartments] = useState([]);

  const [form, setForm] = useState({
    plantId: "",
    depId: "",
    costCenterName: "",
    costCenterCode: "",
    description: "",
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

  // -------- load departments by plant --------

  const loadDepartments = async (plantId) => {
    const res = await API.get("/departments");
    const all = res.data.data || [];

    const filtered = all.filter(d =>
      d.plantId === plantId || d.plant?.id === plantId
    );

    setDepartments(filtered);
  };

  // -------- edit prefill --------

  useEffect(() => {
    if (initialData) {
      const pid = initialData.plantId;
      const did = initialData.depId;

      setForm({
        plantId: pid,
        depId: did,
        costCenterName: initialData.costCenterName || "",
        costCenterCode: initialData.costCenterCode || "",
        description: initialData.description || "",
      });

      if (pid) loadDepartments(pid);
    }
  }, [initialData]);

  // -------- safe change --------

  const change = (k, v) => {
    setForm(prev => ({
      ...prev,
      [k]: v
    }));
  };

  // -------- plant change --------

  const onPlantChange = (v) => {
    const plantId = Number(v);

    setForm(prev => ({
      ...prev,
      plantId,
      depId: ""
    }));

    setDepartments([]);
    loadDepartments(plantId);
  };

  // -------- submit --------

  const submit = async () => {
    try {
      if (!form.plantId) return alert("Select Plant");
      if (!form.depId) return alert("Select Department");
      if (!form.costCenterName.trim()) return alert("Name required");

      const payload = {
        ...form,
        plantId: Number(form.plantId),
        depId: Number(form.depId),
      };

      if (initialData) {
        // EDIT
        await API.put(`/cost-centers/${initialData.id}`, payload);
      } else {
        // CREATE
        await API.post("/cost-centers", payload);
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
          <h2>
            {initialData ? "Edit Cost Center" : "Create Cost Center"}
          </h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        {/* Plant */}

        <div className="form-group">
          <label>Plant *</label>
          <select
            className="form-input"
            value={form.plantId}
            onChange={e => onPlantChange(e.target.value)}
          >
            <option value="">Select Plant</option>
            {plants.map(p => (
              <option key={p.id} value={p.id}>
                {p.plantName}
              </option>
            ))}
          </select>
        </div>

        {/* Department */}

        <div className="form-group">
          <label>Department *</label>
          <select
            className="form-input"
            value={form.depId}
            onChange={e => change("depId", Number(e.target.value))}
            disabled={!form.plantId}
          >
            <option value="">Select Department</option>
            {departments.map(d => (
              <option key={d.id} value={d.id}>
                {d.depName}
              </option>
            ))}
          </select>
        </div>

        {/* Fields */}

        <div className="form-group">
          <label>Cost Center Name *</label>
          <input
            className="form-input"
            placeholder="Enter Name"
            value={form.costCenterName}
            onChange={e => change("costCenterName", e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Cost Center Code</label>
          <input
            className="form-input"
            placeholder="Enter Code"
            value={form.costCenterCode}
            onChange={e => change("costCenterCode", e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            className="form-textarea"
            value={form.description}
            onChange={e => change("description", e.target.value)}
          />
        </div>

        {/* Actions */}

        <div className="form-actions">
          <button className="btn-primary" onClick={submit}>
            {initialData ? "Update Cost Center" : "Save Cost Center"}
          </button>

          <button className="btn-secondary" onClick={onClose}>
            Cancel
          </button>
        </div>

      </div>
    </div>
  );
}
