# MySQL 연동 및 application.properties

파일: `src/main/resources/application.properties`

| 설정 | 의미 |
|------|------|
| `spring.datasource.url` | JDBC URL. `board_study` DB, 타임존·문자셋 |
| `spring.datasource.username` | MySQL 사용자 |
| `spring.datasource.password` | 비밀번호 |
| `spring.jpa.hibernate.ddl-auto` | `update` = Entity에 맞게 테이블 자동 반영 (개발용) |
| `spring.jpa.show-sql` | 실행 SQL 콘솔 출력 |
| `spring.jpa.properties.hibernate.format_sql` | SQL 예쁘게 줄바꿈 |

## DB 생성

```sql
CREATE DATABASE IF NOT EXISTS board_study
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
```

전체 스크립트: `db/schema.sql`

## 실행 순서

1. MySQL 실행  
2. DB 생성  
3. properties 계정 수정  
4. 애플리케이션 실행 → `board` 테이블 자동 생성(`ddl-auto=update`)  
5. http://localhost:8080/boards  
