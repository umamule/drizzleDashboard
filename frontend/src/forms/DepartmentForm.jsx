import { useEffect, useState } from "react";
import API from "../api/api";


export default function DepartmentForm({
  plants,
  onClose,
  onSaved,
  initialData
}) {
  const [form, setForm] = useState({
    plantId: "",
    depName: "",
    depCode: "",
    depDescription: "",
  });

  // -------- edit prefill --------

  useEffect(() => {
    if (!initialData) return;

    setForm({
      plantId: initialData.plantId || "",
      depName: initialData.depName || "",
      depCode: initialData.depCode || "",
      depDescription: initialData.depDescription || "",
    });
  }, [initialData]);

  const change = (k, v) => setForm(p => ({ ...p, [k]: v }));

  // -------- submit --------

  const submit = async () => {
    const payload = {
      ...form,
      plantId: Number(form.plantId),
    };

    if (initialData)
      await API.put(`/departments/${initialData.id}`, payload);
    else
      await API.post("/departments", payload);

    onSaved();
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card">

        <div className="modal-header">
          <h3>{initialData ? "Edit Department" : "Create Department"}</h3>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <div className="form-group">
          <label>Plant *</label>
          <select
            className="form-input"
            value={form.plantId}
            onChange={e => change("plantId", Number(e.target.value))}
          >
            <option value="">Select Plant</option>
            {plants.map(p => (
              <option key={p.id} value={p.id}>{p.plantName}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Department Name *</label>
          <input
            className="form-input"
            value={form.depName}
            onChange={e => change("depName", e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Department Code</label>
          <input
            className="form-input"
            value={form.depCode}
            onChange={e => change("depCode", e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            className="form-textarea"
            value={form.depDescription}
            onChange={e => change("depDescription", e.target.value)}
          />
        </div>

        <div className="form-actions">
          <button className="btn-primary" onClick={submit}>
            {initialData ? "Update" : "Save"}
          </button>
          <button className="btn-secondary" onClick={onClose}>
            Cancel
          </button>
        </div>

      </div>
    </div>
  );
}
