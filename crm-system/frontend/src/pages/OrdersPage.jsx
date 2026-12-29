import { useEffect, useState } from 'react';
import api from '../api/client';

const emptyForm = { customerId: '', productName: '', quantity: 1, unitPrice: 100000, status: 'PENDING' };

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState(emptyForm);

  const load = async () => {
    const [oRes, cRes] = await Promise.all([api.get('/orders'), api.get('/customers')]);
    setOrders(oRes.data);
    setCustomers(cRes.data);
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const customer = customers.find((c) => String(c.id) === String(form.customerId));
    await api.post('/orders', {
      ...form,
      customerId: Number(form.customerId),
      customerName: customer ? customer.name : '',
      quantity: Number(form.quantity),
      unitPrice: Number(form.unitPrice)
    });
    setForm(emptyForm);
    load();
  };

  const handleStatusChange = async (order, nextStatus) => {
    await api.put(`/orders/${order.id}`, { ...order, status: nextStatus });
    load();
  };

  const handleDelete = async (id) => {
    await api.delete(`/orders/${id}`);
    load();
  };

  return (
    <div>
      <h3 className="fw-bold mb-3">주문 관리</h3>

      <form onSubmit={handleSubmit} className="card shadow-sm border-0 p-3 mb-4">
        <div className="row g-2">
          <div className="col-md-2">
            <select className="form-select" required value={form.customerId}
              onChange={(e) => setForm({ ...form, customerId: e.target.value })}>
              <option value="">고객 선택*</option>
              {customers.map((c) => <option key={c.id} value={c.id}>{c.name} ({c.company})</option>)}
            </select>
          </div>
          <div className="col-md-3">
            <input className="form-control" placeholder="제품명*" required value={form.productName}
              onChange={(e) => setForm({ ...form, productName: e.target.value })} />
          </div>
          <div className="col-md-2">
            <input className="form-control" type="number" min="1" placeholder="수량" value={form.quantity}
              onChange={(e) => setForm({ ...form, quantity: e.target.value })} />
          </div>
          <div className="col-md-3">
            <input className="form-control" type="number" min="0" placeholder="단가(원)" value={form.unitPrice}
              onChange={(e) => setForm({ ...form, unitPrice: e.target.value })} />
          </div>
          <div className="col-md-2">
            <button className="btn btn-primary w-100" type="submit">주문 등록</button>
          </div>
        </div>
      </form>

      <div className="card shadow-sm border-0">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th>ID</th><th>고객</th><th>제품명</th><th>수량</th><th>단가</th><th>총액</th><th>주문일</th><th>상태</th><th>삭제</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>{o.customerName}</td>
                <td className="fw-semibold">{o.productName}</td>
                <td>{o.quantity}</td>
                <td>{Number(o.unitPrice).toLocaleString()}원</td>
                <td className="fw-bold text-primary">{Number(o.totalAmount).toLocaleString()}원</td>
                <td>{o.orderDate}</td>
                <td>
                  <select className="form-select form-select-sm" value={o.status}
                    onChange={(e) => handleStatusChange(o, e.target.value)}>
                    <option>PENDING</option><option>PROCESSING</option><option>SHIPPED</option>
                    <option>COMPLETED</option><option>CANCELLED</option>
                  </select>
                </td>
                <td>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(o.id)}>삭제</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
