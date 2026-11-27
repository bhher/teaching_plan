// ============================================================
// 역할: 1·2·3단계를 탭으로 바꿔 가며 보여 주는 수업용 화면
//   각 단계는 "그 단계까지의 완성 코드"이므로 단계를 오가며 코드를 비교해 보세요.
// ============================================================
import { useState } from 'react';
import Step1 from './steps/Step1ShopPage';
import Step2 from './steps/Step2ShopPage';
import Step3 from './steps/Step3ShopPage';

const STEPS = [
  {
    id: 1,
    label: '1단계',
    title: '상품 목록 렌더링 & 장바구니 담기',
    goals: [
      'PRODUCTS 배열을 map + key 로 렌더링하고 props 로 전달',
      '[담기] 클릭 → onAdd 콜백으로 ShopPage 의 cart 상태 갱신',
      '이미 담긴 상품은 새 줄 대신 qty 만 +1',
      '총 금액은 useState 가 아니라 reduce 로 렌더링 시점에 계산',
    ],
    Component: Step1,
  },
  {
    id: 2,
    label: '2단계',
    title: '수량 조절(+ / -) 및 항목 삭제',
    goals: [
      'map + filter 로 원본을 바꾸지 않고(불변성) 상태 갱신',
      '[-] 로 수량이 0이 되면 자동 제거 (map 뒤에 filter 체이닝)',
      '[삭제] 는 수량과 상관없이 즉시 제거',
      '장바구니 (N개) 처럼 총 수량 표시',
    ],
    Component: Step2,
  },
  {
    id: 3,
    label: '3단계',
    title: '검색어 & 카테고리 필터',
    goals: [
      'SearchBar 의 input / select 를 제어 컴포넌트로 연결',
      '원본 PRODUCTS 는 그대로 두고 filteredProducts 를 계산해서 전달',
      '카테고리 + 검색어 AND 조건, 대소문자·앞뒤 공백 무시',
      '결과가 없으면 "조건에 맞는 상품이 없습니다." 표시',
    ],
    Component: Step3,
  },
];

export default function App() {
  const [stepId, setStepId] = useState(1);
  const step = STEPS.find((item) => item.id === stepId);
  const StepComponent = step.Component;

  return (
    <div style={{ maxWidth: 820, margin: '0 auto', padding: 16, fontFamily: 'sans-serif' }}>
      <h1 style={{ marginBottom: 4 }}>🛒 미니 장바구니</h1>
      <p style={{ color: '#666', marginTop: 0 }}>리액트 컴포넌트 설계 실습</p>

      {/* 단계 선택 탭 */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        {STEPS.map((item) => (
          <button
            key={item.id}
            onClick={() => setStepId(item.id)}
            style={{
              padding: '8px 16px',
              borderRadius: 8,
              border: '1px solid #2563eb',
              background: item.id === stepId ? '#2563eb' : '#fff',
              color: item.id === stepId ? '#fff' : '#2563eb',
              fontWeight: 'bold',
              cursor: 'pointer',
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* 학습 목표 */}
      <div style={{ background: '#f1f6fd', borderRadius: 8, padding: '10px 16px', marginBottom: 8 }}>
        <strong>
          {step.label}: {step.title}
        </strong>
        <ul style={{ margin: '6px 0 0', paddingLeft: 20, color: '#334155' }}>
          {step.goals.map((goal) => (
            <li key={goal}>{goal}</li>
          ))}
        </ul>
      </div>

      <hr style={{ border: 0, borderTop: '1px solid #ddd' }} />

      {/* 선택한 단계의 쇼핑 화면 (단계가 바뀌면 컴포넌트가 새로 만들어져 장바구니도 비워짐) */}
      <StepComponent />
    </div>
  );
}
