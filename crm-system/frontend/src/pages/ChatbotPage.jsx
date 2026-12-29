import { useState } from 'react';
import api from '../api/client';

export default function ChatbotPage() {
  const [messages, setMessages] = useState([
    { role: 'bot', text: '안녕하세요! CRM AI 고객 문의 챗봇입니다. 주문/배송, 불량/교환, 생산/라인, 고객/VIP 등에 대해 질문해 보세요.' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const send = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setMessages((prev) => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setLoading(true);
    try {
      const res = await api.post('/ai/chat', { message: userMsg });
      setMessages((prev) => [...prev, { role: 'bot', text: res.data.reply }]);
    } catch {
      setMessages((prev) => [...prev, { role: 'bot', text: '응답을 불러오지 못했습니다. 백엔드 서버를 확인하세요.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 760 }}>
      <h3 className="fw-bold mb-3">AI 고객 문의 챗봇</h3>
      <div className="card shadow-sm border-0">
        <div className="card-body" style={{ height: 420, overflowY: 'auto' }}>
          {messages.map((m, idx) => (
            <div key={idx} className={`d-flex mb-2 ${m.role === 'user' ? 'justify-content-end' : 'justify-content-start'}`}>
              <div className={`p-2 px-3 rounded-3 ${m.role === 'user' ? 'bg-primary text-white' : 'bg-light border'}`}
                style={{ maxWidth: '80%', whiteSpace: 'pre-line' }}>
                {m.text}
              </div>
            </div>
          ))}
          {loading && <div className="text-muted small">답변 생성 중...</div>}
        </div>
        <form onSubmit={send} className="card-footer bg-white d-flex gap-2">
          <input className="form-control" placeholder="문의 내용을 입력하세요..."
            value={input} onChange={(e) => setInput(e.target.value)} />
          <button className="btn btn-primary" type="submit" disabled={loading}>전송</button>
        </form>
      </div>
    </div>
  );
}
