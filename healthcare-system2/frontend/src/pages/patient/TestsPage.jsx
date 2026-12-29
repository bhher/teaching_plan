import { useEffect, useState } from 'react';
import { listTestResults } from '../../api/medicalApi';

export default function TestsPage() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    listTestResults({ size: 50 }).then((r) => setItems(r.data.content || [])).catch(console.error);
  }, []);
  return (
    <div>
      <h2 className="page-title">검사 결과</h2>
      <p className="page-desc">검사 종류, 결과값, 참고 범위를 조회합니다.</p>
      <div className="panel">
        <table className="table">
          <thead><tr><th>검사일</th><th>검사명</th><th>결과</th><th>참고범위</th><th>메모</th></tr></thead>
          <tbody>
            {items.map((t) => (
              <tr key={t.id}><td>{t.testDate}</td><td>{t.testName}</td><td>{t.resultValue}</td><td>{t.referenceRange}</td><td>{t.notes}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
