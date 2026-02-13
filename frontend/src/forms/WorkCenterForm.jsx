import { useEffect, useState } from "react";
import API from "../api/api";

export default function WorkCenterForm({ onClose, onSaved, initialData }) {
  const [plants, setPlants] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [costCenters, setCostCenters] = useState([]);

  const [form, setForm] = useState({
    plantId: "",
    depId: "",
    costCenterId: "",
    workName: "",
    workCode: "",
    workDescription: "",
  });

  // ---------- load plants ----------

  useEffect(() => {
    document.body.style.overflow = "hidden";
    loadPlants();
    return () => (document.body.style.overflow = "auto");
  }, []);

  const loadPlants = async () => {
    const res = await API.get("/plants");
    setPlants(res.data.data || []);
  };

  // ---------- loaders ----------

  const loadDepartments = async (plantId) => {
    const res = await API.get("/departments");
    const all = res.data.data || [];

    setDepartments(
      all.filter(d =>
        d.plantId === plantId ||
        d.plant?.id === plantId
      )
    );
  };

  const loadCostCenters = async (depId) => {
    const res = await API.get("/cost-centers");
    const all = res.data.data || [];

    setCostCenters(
      all.filter(c =>
        c.depId === depId ||
        c.department?.id === depId
      )
    );
  };

  // ---------- edit prefill ----------

  useEffect(() => {
    if (!initialData) return;

    const pid = initialData.plantId;
    const did = initialData.depId;
    const cid = initialData.costCenterId;

    setForm({
      plantId: pid,
      depId: did,
      costCenterId: cid,
      workName: initialData.workName || "",
      workCode: initialData.workCode || "",
      workDescription: initialData.workDescription || "",
    });

    if (pid) loadDepartments(pid);
    if (did) loadCostCenters(did);

  }, [initialData]);

  // ---------- safe change ----------

  const change = (k, v) => {
    setForm(prev => ({
      ...prev,
      [k]: v
    }));
  };

  // ---------- handlers ----------

  const onPlantChange = (v) => {
    const plantId = Number(v);

    setForm(prev => ({
      ...prev,
      plantId,
      depId: "",
      costCenterId: ""
    }));

    setDepartments([]);
    setCostCenters([]);
    loadDepartments(plantId);
  };

  const onDepChange = (v) => {
    const depId = Number(v);

    setForm(prev => ({
      ...prev,
      depId,
      costCenterId: ""
    }));

    setCostCenters([]);
    loadCostCenters(depId);
  };

  // ---------- submit ----------

  const submit = async () => {
    try {
      if (!form.plantId) return alert("Select Plant");
      if (!form.depId) return alert("Select Department");
      if (!form.costCenterId) return alert("Select Cost Center");
      if (!form.workName.trim()) return alert("Work name required");

      const payload = {
        ...form,
        plantId: Number(form.plantId),
        depId: Number(form.depId),
        costCenterId: Number(form.costCenterId),
      };

      if (initialData) {
        // EDIT
        await API.put(`/work-centers/${initialData.id}`, payload);
      } else {
        // CREATE
        await API.post("/work-centers", payload);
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
            {initialData ? "Edit Work Center" : "Create Work Center"}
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
            disabled={!form.plantId}
            onChange={e => onDepChange(e.target.value)}
          >
            <option value="">Select Department</option>
            {departments.map(d => (
              <option key={d.id} value={d.id}>
                {d.depName}
              </option>
            ))}
          </select>
        </div>

        {/* Cost Center */}

        <div className="form-group">
          <label>Cost Center *</label>
          <select
            className="form-input"
            value={form.costCenterId}
            disabled={!form.depId}
            onChange={e => change("costCenterId", Number(e.target.value))}
          >
            <option value="">Select Cost Center</option>
            {costCenters.map(c => (
              <option key={c.id} value={c.id}>
                {c.costCenterName}
              </option>
            ))}
          </select>
        </div>

        {/* Fields */}

        <div className="form-group">
          <label>Work Center Name *</label>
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

        {/* Actions */}

        <div className="form-actions">
          <button className="btn-primary" onClick={submit}>
            {initialData ? "Update Work Center" : "Save Work Center"}
          </button>

          <button className="btn-secondary" onClick={onClose}>
            Cancel
          </button>
        </div>

      </div>
    </div>
  );
}
