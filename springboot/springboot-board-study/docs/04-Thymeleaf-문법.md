# Thymeleaf 주요 문법 정리

| 문법 | 의미 | 예 |
|------|------|-----|
| `${...}` | 변수 식 (Model 속성) | `${board.title}` |
| `*{...}` | 선택 식 (`th:object` 기준) | `*{title}` |
| `th:text` | 태그 텍스트 교체 | `th:text="${board.title}"` |
| `th:each` | 반복 | `th:each="b : ${boards.content}"` |
| `th:if` | 조건 렌더 | `th:if="${message}"` |
| `th:href` | 링크 URL | `th:href="@{/boards}"` |
| `th:action` | form action | `th:action="@{/boards}"` |
| `th:object` | 폼 바인딩 객체 | `th:object="${boardRequest}"` |
| `th:field` | input name/id/value | `th:field="*{title}"` |
| `th:value` | value 속성 | `th:value="${keyword}"` |
| `@{...}` | URL 링크 식 | `@{\/boards/{id}(id=${b.id})}` |

### `${}` vs `*{}`

- `${boardRequest.title}` : Model에서 객체·필드 직접 접근  
- `th:object` + `*{title}` : 폼 전용, 검증 에러·값 유지에 유리  

화면별 주석은 `templates/board/*.html` 상단에도 있습니다.
