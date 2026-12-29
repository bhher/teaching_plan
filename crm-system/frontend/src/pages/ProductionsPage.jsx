import { useEffect, useState } from 'react';
import api from '../api/client';

const emptyForm = { productName: '', lineName: '라인-1', targetQty: 100, producedQty: 0, defectQty: 0, status: 'IN_PROGRESS' };

export default function ProductionsPage() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);

  const load = async () => {
    const res = await api.get('/productions');
    setItems(res.data);
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post('/productions', {
      ...form,
      targetQty: Number(form.targetQty),
      producedQty: Number(form.producedQty),
      defectQty: Number(form.defectQty)
    });
    setForm(emptyForm);
    load();
  };

  const handleDelete = async (id) => {
    await api.delete(`/productions/${id}`);
    load();
  };

  return (
    <div>
      <h3 className="fw-bold mb-3">생산 관리</h3>

      <form onSubmit={handleSubmit} className="card shadow-sm border-0 p-3 mb-4">
        <div className="row g-2">
          <div className="col-md-3">
            <input className="form-control" placeholder="제품명*" required value={form.productName}
              onChange={(e) => setForm({ ...form, productName: e.target.value })} />
          </div>
          <div className="col-md-2">
            <select className="form-select" value={form.lineName}
              onChange={(e) => setForm({ ...form, lineName: e.target.value })}>
              <option>라인-1</option><option>라인-2</option><option>라인-3</option>
            </select>
          </div>
          <div className="col-md-2">
            <input className="form-control" type="number" min="1" placeholder="목표수량" value={form.targetQty}
              onChange={(e) => setForm({ ...form, targetQty: e.target.value })} />
          </div>
          <div className="col-md-2">
            <input className="form-control" type="number" min="0" placeholder="생산수량" value={form.producedQty}
              onChange={(e) => setForm({ ...form, producedQty: e.target.value })} />
          </div>
          <div className="col-md-1">
            <input className="form-control" type="number" min="0" placeholder="불량" value={form.defectQty}
              onChange={(e) => setForm({ ...form, defectQty: e.target.value })} />
          </div>
          <div className="col-md-2">
            <button className="btn btn-primary w-100" type="submit">등록</button>
          </div>
        </div>
      </form>

      <div className="card shadow-sm border-0">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th>ID</th><th>제품명</th><th>라인</th><th>목표</th><th>생산</th><th>불량</th><th>달성률</th><th>불량률</th><th>생산일</th><th>삭제</th>
            </tr>
          </thead>
          <tbody>
            {items.map((p) => {
              const achieve = p.targetQty ? ((p.producedQty / p.targetQty) * 100).toFixed(1) : '0.0';
              const defect = p.producedQty ? ((p.defectQty / p.producedQty) * 100).toFixed(2) : '0.00';
              return (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td className="fw-semibold">{p.productName}</td>
                  <td>{p.lineName}</td>
                  <td>{p.targetQty}</td>
                  <td>{p.producedQty}</td>
                  <td>{p.defectQty}</td>
                  <td><span className="badge bg-primary">{achieve}%</span></td>
                  <td><span className={`badge ${Number(defect) > 4 ? 'bg-danger' : 'bg-success'}`}>{defect}%</span></td>
                  <td>{p.productionDate}</td>
                  <td>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(p.id)}>삭제</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
