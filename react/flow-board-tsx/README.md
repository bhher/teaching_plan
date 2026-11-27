# Flow - 칸반 작업판 (TypeScript)

`flow-board`(JSX)를 TypeScript로 옮긴 버전입니다.  
기능은 동일하고, 타입(`Column`, `Card`, 핸들러)을 명시했습니다.

## 실행

```bash
cd react/flow-board-tsx
npm install
npm run dev
```

## JSX → TSX 변경 요약

| 항목 | 내용 |
|------|------|
| 확장자 | `.jsx` → `.tsx`, `vite.config.js` → `.ts` |
| 타입 | `src/types/kanban.ts`에 `Column`, `Card`, 핸들러 타입 |
| 설정 | `tsconfig.json`, `@types/react`, `typescript` |
| 빌드 | `npm run build` 시 `tsc --noEmit` 후 Vite 빌드 |

원본 설명 문서는 `../flow-board/docs/`를 참고하세요.
