import { useEffect, useState } from 'react';
import { markNotificationRead, myNotifications, publicNotices } from '../../api/notifyApi';

export default function NotificationsPage() {
  const [items, setItems] = useState([]);
  const [notices, setNotices] = useState([]);

  const load = async () => {
    const [n, notice] = await Promise.all([myNotifications({ size: 50 }), publicNotices()]);
    setItems(n.data.content || []);
    setNotices(notice.data || []);
  };

  useEffect(() => { load().catch(console.error); }, []);

  const mark = async (id) => {
    await markNotificationRead(id);
    load();
  };

  return (
    <div>
      <h2 className="page-title">알림</h2>
      <p className="page-desc">예약·진료 관련 알림과 공지사항을 확인합니다.</p>
      <div className="row g-3">
        <div className="col-lg-7">
          <div className="panel">
            <h5 className="mb-3">내 알림</h5>
            {items.length === 0 && <div className="text-muted">알림이 없습니다.</div>}
            {items.map((n) => (
              <div key={n.id} className="border-bottom py-2 d-flex justify-content-between gap-3">
                <div>
                  <div className="fw-semibold">{n.title}</div>
                  <div className="small text-muted">{n.message}</div>
                </div>
                {!n.readFlag && <button className="btn btn-sm btn-outline-primary" onClick={() => mark(n.id)}>읽음</button>}
              </div>
            ))}
          </div>
        </div>
        <div className="col-lg-5">
          <div className="panel">
            <h5 className="mb-3">공지사항</h5>
            {notices.map((n) => (
              <div key={n.id} className="mb-3">
                <div className="fw-semibold">{n.title}</div>
                <div className="small text-muted">{n.content}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
