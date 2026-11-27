# MoneyLog 수업 자료

React 가계부 프로젝트 **MoneyLog**를 단계별로 만들며 배우는 수업 문서입니다.

## 문서 구성

| 파일 | 내용 |
|------|------|
| [01-단계1-Vite환경설정.md](./01-단계1-Vite환경설정.md) | Vite 생성, 패키지 설치, 폴더·골격 |
| [02-단계2-레이아웃CSS.md](./02-단계2-레이아웃CSS.md) | 금융 대시보드 UI·CSS·반응형 |
| [03-단계3-Props연결.md](./03-단계3-Props연결.md) | Hook, 예제 데이터, props 데이터 흐름 |
| [04-단계4-거래등록.md](./04-단계4-거래등록.md) | 모달 폼, 검증, `addTransaction` |
| [08-단계8-Recharts그래프.md](./08-단계8-Recharts그래프.md) | Bar/Pie/Line, chartData 변환 |
| [01-04-통합.md](./01-04-통합.md) | 1~4단계를 한 파일로 이어 읽기 |
| [_App.css.소스.txt](./_App.css.소스.txt) | `src/App.css` 전체 |
| [_index.css.소스.txt](./_index.css.소스.txt) | `src/index.css` 전체 |
| [_App.jsx.소스.txt](./_App.jsx.소스.txt) | `src/App.jsx` (4단계 완료본) |
| [_useTransactions.js.소스.txt](./_useTransactions.js.소스.txt) | Hook (4단계 완료본) |
| [_TransactionForm.jsx.소스.txt](./_TransactionForm.jsx.소스.txt) | 등록 폼 전체 |
| [_Statistics.jsx.소스.txt](./_Statistics.jsx.소스.txt) | Recharts 통계 컴포넌트 |
| [_chartData.js.소스.txt](./_chartData.js.소스.txt) | 그래프용 데이터 변환 |

## 프로젝트 위치

```
react/money-log/
```

## 실행

```bash
cd react/money-log
npm install
npm run dev
```

## 전체 로드맵 (요청서 기준)

1. ✅ Vite 프로젝트 · 환경 설정  
2. ✅ 레이아웃 · CSS  
3. ✅ 컴포넌트 · Props 연결  
4. ✅ 수입·지출 등록  
5. 조회 · 수정 · 삭제  
6. 검색 · 필터  
7. 대시보드 합계 고도화  
8. ✅ Recharts 그래프  
9. localStorage  
10. 테스트 · 오류 수정  

## 수업 시 권장 흐름

1. **왜 나누는가?** → 한 번에 완성하지 않고 단계마다 `npm run dev`로 확인  
2. **개념 → 코드 → 실행** 순서 (예: props 설명 → `App.jsx` → 월 이동 시연)  
3. 학생은 **해당 단계 파일만** 따라 치고, 다음 단계는 감추기  
4. 통합본(`01-04-통합.md`)은 복습·과제용  

## 선수 지식

- HTML / CSS / JavaScript 기본  
- React: 컴포넌트, props, `useState`, `map` / `filter`  
