import { useEffect, useMemo, useState } from "react";
import API from "../api/api";


export default function WorkCenterForm({
  plants,
  departments,
  costCenters,
  onClose,
  onSaved,
  initialData
}) {
  const [form, setForm] = useState({
    plantId: "",
    depId: "",
    costCenterId: "",
    workName: "",
    workCode: "",
    workDescription: "",
  });

  useEffect(() => {
    if (!initialData) return;

    setForm({
      plantId: initialData.plantId,
      depId: initialData.depId,
      costCenterId: initialData.costCenterId,
      workName: initialData.workName || "",
      workCode: initialData.workCode || "",
      workDescription: initialData.workDescription || "",
    });
  }, [initialData]);

  const filteredDepartments = useMemo(
    () => departments.filter(d => d.plantId === form.plantId),
    [departments, form.plantId]
  );

  const filteredCostCenters = useMemo(
    () => costCenters.filter(c => c.depId === form.depId),
    [costCenters, form.depId]
  );

  const change = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const submit = async () => {
    const payload = {
      ...form,
      plantId: Number(form.plantId),
      depId: Number(form.depId),
      costCenterId: Number(form.costCenterId),
    };

    if (initialData)
      await API.put(`/work-centers/${initialData.id}`, payload);
    else
      await API.post("/work-centers", payload);

    onSaved();
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card">

        <div className="modal-header">
          <h3>{initialData ? "Edit Work Center" : "Create Work Center"}</h3>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <div className="form-group">
          <label>Plant *</label>
          <select
            className="form-input"
            value={form.plantId}
            onChange={e =>
              setForm({ ...form, plantId: Number(e.target.value), depId:"", costCenterId:"" })
            }
          >
            <option value="">Select Plant</option>
            {plants.map(p => (
              <option key={p.id} value={p.id}>{p.plantName}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Department *</label>
          <select
            className="form-input"
            value={form.depId}
            disabled={!form.plantId}
            onChange={e => change("depId", Number(e.target.value))}
          >
            <option value="">Select Department</option>
            {filteredDepartments.map(d => (
              <option key={d.id} value={d.id}>{d.depName}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Cost Center *</label>
          <select
            className="form-input"
            value={form.costCenterId}
            disabled={!form.depId}
            onChange={e => change("costCenterId", Number(e.target.value))}
          >
            <option value="">Select Cost Center</option>
            {filteredCostCenters.map(c => (
              <option key={c.id} value={c.id}>{c.costCenterName}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Work Name *</label>
          <input
            className="form-input"
            value={form.workName}
            onChange={e => change("workName", e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Work Code</label>
          <input
            className="form-input"
            value={form.workCode}
            onChange={e => change("workCode", e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            className="form-textarea"
            value={form.workDescription}
            onChange={e => change("workDescription", e.target.value)}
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
