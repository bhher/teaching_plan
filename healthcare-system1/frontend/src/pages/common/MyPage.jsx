import { useAuth } from '../../contexts/AuthContext';

export default function MyPage() {
  const { user } = useAuth();
  return (
    <div>
      <h2 className="page-title">마이페이지</h2>
      <p className="page-desc">계정 기본 정보를 확인합니다.</p>
      <div className="panel" style={{ maxWidth: 520 }}>
        <div className="mb-2"><strong>이름</strong>: {user?.name}</div>
        <div className="mb-2"><strong>이메일</strong>: {user?.email}</div>
        <div className="mb-2"><strong>권한</strong>: {user?.role}</div>
        <div><strong>회원 ID</strong>: {user?.id}</div>
      </div>
    </div>
  );
}
