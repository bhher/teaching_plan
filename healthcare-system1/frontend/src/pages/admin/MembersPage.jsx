import { useEffect, useState } from 'react';
import { listMembers, updateMemberStatus } from '../../api/authApi';

export default function MembersPage() {
  const [q, setQ] = useState('');
  const [items, setItems] = useState([]);
  const load = () => listMembers({ q, size: 50 }).then((r) => setItems(r.data.content || []));
  useEffect(() => { load().catch(console.error); }, []);

  const change = async (id, status) => {
    await updateMemberStatus(id, status);
    load();
  };

  return (
    <div>
      <h2 className="page-title">회원 관리</h2>
      <p className="page-desc">전체 회원 조회 및 상태 변경</p>
      <div className="panel mb-3 d-flex gap-2">
        <input className="form-control" value={q} onChange={(e) => setQ(e.target.value)} placeholder="이름/이메일" />
        <button className="btn btn-primary" onClick={() => load()}>검색</button>
      </div>
      <div className="panel">
        <table className="table">
          <thead><tr><th>ID</th><th>이름</th><th>이메일</th><th>권한</th><th>상태</th><th></th></tr></thead>
          <tbody>
            {items.map((m) => (
              <tr key={m.id}>
                <td>{m.id}</td><td>{m.name}</td><td>{m.email}</td><td>{m.role}</td><td>{m.status}</td>
                <td className="d-flex gap-1">
                  <button className="btn btn-sm btn-outline-success" onClick={() => change(m.id, 'ACTIVE')}>활성</button>
                  <button className="btn btn-sm btn-outline-warning" onClick={() => change(m.id, 'INACTIVE')}>비활성</button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => change(m.id, 'BLOCKED')}>차단</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
