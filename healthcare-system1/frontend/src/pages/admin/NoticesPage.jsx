import { useEffect, useState } from 'react';
import { createNotice, listNotices, updateNotice } from '../../api/notifyApi';

export default function NoticesPage() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ title: '', content: '', published: true });

  const load = () => listNotices().then((r) => setItems(r.data || []));
  useEffect(() => { load().catch(console.error); }, []);

  const submit = async (e) => {
    e.preventDefault();
    await createNotice(form);
    setForm({ title: '', content: '', published: true });
    load();
  };

  return (
    <div>
      <h2 className="page-title">공지사항 관리</h2>
      <p className="page-desc">병원 공지사항을 등록하고 게시 상태를 관리합니다.</p>
      <div className="row g-3">
        <div className="col-md-4">
          <form className="panel" onSubmit={submit}>
            <div className="mb-2"><label className="form-label">제목</label><input className="form-control" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></div>
            <div className="mb-2"><label className="form-label">내용</label><textarea className="form-control" rows={5} value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} required /></div>
            <div className="form-check mb-3">
              <input className="form-check-input" type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} id="pub" />
              <label className="form-check-label" htmlFor="pub">게시</label>
            </div>
            <button className="btn btn-primary">등록</button>
          </form>
        </div>
        <div className="col-md-8">
          <div className="panel">
            {items.map((n) => (
              <div key={n.id} className="border-bottom py-3 d-flex justify-content-between gap-3">
                <div>
                  <div className="fw-semibold">{n.title}</div>
                  <div className="small text-muted">{n.content}</div>
                </div>
                <button className="btn btn-sm btn-outline-secondary" onClick={() => updateNotice(n.id, { published: !n.published }).then(load)}>
                  {n.published ? '비공개' : '게시'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
