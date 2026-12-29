import { useEffect, useState } from 'react';
import {
  Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis
} from 'recharts';
import api from '../api/client';

const COLORS = ['#0d6efd', '#198754', '#ffc107', '#dc3545'];

export default function DashboardPage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/dashboard/summary')
      .then((res) => setData(res.data))
      .catch(() => setError('대시보드 데이터를 불러오지 못했습니다. 백엔드(8081)가 실행 중인지 확인하세요.'));
  }, []);

  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!data) return <p>불러오는 중...</p>;

  return (
    <div>
      <h3 className="fw-bold mb-4">관리자 대시보드</h3>

      <div className="row g-3 mb-4">
        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <div className="text-muted small">총 고객 수</div>
              <div className="fs-3 fw-bold">{data.totalCustomers}명</div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <div className="text-muted small">총 주문 건수</div>
              <div className="fs-3 fw-bold">{data.totalOrders}건</div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <div className="text-muted small">누적 매출</div>
              <div className="fs-4 fw-bold text-primary">
                {Number(data.totalRevenue).toLocaleString()}원
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <div className="text-muted small">평균 생산 불량률</div>
              <div className="fs-3 fw-bold text-danger">{data.defectRate}%</div>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-3">
        <div className="col-lg-8">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h6 className="fw-bold mb-3">월별 매출 추이</h6>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={data.monthlySales}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(v) => `${Number(v).toLocaleString()}원`} />
                  <Bar dataKey="revenue" name="매출(원)" fill="#0d6efd" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h6 className="fw-bold mb-3">등급별 고객 분포</h6>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie data={data.customerGrades} dataKey="count" nameKey="grade" outerRadius={90} label>
                    {data.customerGrades.map((_, idx) => (
                      <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="col-12">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h6 className="fw-bold mb-3">생산 라인별 실적 및 불량률</h6>
              <table className="table table-sm align-middle mb-0">
                <thead>
                  <tr>
                    <th>라인</th>
                    <th>생산 수량</th>
                    <th>불량 수량</th>
                    <th>불량률</th>
                  </tr>
                </thead>
                <tbody>
                  {data.lineStats.map((row) => (
                    <tr key={row.line}>
                      <td className="fw-semibold">{row.line}</td>
                      <td>{row.produced}</td>
                      <td>{row.defects}</td>
                      <td>
                        <span className={`badge ${row.defectRate > 4 ? 'bg-danger' : 'bg-success'}`}>
                          {row.defectRate}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
