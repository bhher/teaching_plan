import { useEffect, useState } from 'react';
import api from '../api/client';

export default function ConsultationsPage() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ customerName: '', title: '', content: '' });
  const [loadingId, setLoadingId] = useState(null);

  const load = async () => {
    const res = await api.get('/consultations');
    setList(res.data);
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post('/consultations', form);
    setForm({ customerName: '', title: '', content: '' });
    load();
  };

  const handleSummarize = async (id) => {
    setLoadingId(id);
    try {
      await api.post(`/consultations/${id}/summarize`);
      await load();
    } finally {
      setLoadingId(null);
    }
  };

  const handleDelete = async (id) => {
    await api.delete(`/consultations/${id}`);
    load();
  };

  return (
    <div>
      <h3 className="fw-bold mb-3">상담 관리 & AI 요약</h3>

      <form onSubmit={handleSubmit} className="card shadow-sm border-0 p-3 mb-4">
        <div className="row g-2 mb-2">
          <div className="col-md-4">
            <input className="form-control" placeholder="고객명" value={form.customerName}
              onChange={(e) => setForm({ ...form, customerName: e.target.value })} />
          </div>
          <div className="col-md-8">
            <input className="form-control" placeholder="상담 제목*" required value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </div>
        </div>
        <textarea className="form-control mb-2" rows={3} placeholder="상담 내용을 입력하세요*" required
          value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} />
        <button className="btn btn-primary" type="submit">상담 등록</button>
      </form>

      <div className="d-flex flex-column gap-3">
        {list.map((c) => (
          <div key={c.id} className="card shadow-sm border-0">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <div>
                  <span className="fw-bold fs-5 me-2">{c.title}</span>
                  <span className="text-muted small">{c.customerName}</span>
                  {c.sentiment && (
                    <span className={`badge ms-2 ${c.sentiment === '불만' ? 'bg-danger' : c.sentiment === '긍정' ? 'bg-success' : 'bg-secondary'}`}>
                      {c.sentiment}
                    </span>
                  )}
                </div>
                <div className="d-flex gap-2">
                  <button className="btn btn-sm btn-outline-primary"
                    disabled={loadingId === c.id}
                    onClick={() => handleSummarize(c.id)}>
                    {loadingId === c.id ? '요약 중...' : '✨ AI 요약'}
                  </button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(c.id)}>삭제</button>
                </div>
              </div>
              <p className="mb-2">{c.content}</p>
              {c.aiSummary && (
                <div className="alert alert-light border mb-0" style={{ whiteSpace: 'pre-line' }}>
                  <div className="fw-semibold small text-primary mb-1">AI 요약 결과</div>
                  {c.aiSummary}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
