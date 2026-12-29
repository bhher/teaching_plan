# Kculture vs 17-Kculture-Platform 비교

| 구분 | **17-Kculture-Platform** (기초) | **kculture** (확장) |
|------|--------------------------------|---------------------|
| 경로 | `jsp/예제/17-Kculture-Platform` | `jsp/예제/kculture` |
| 역할 | Front Controller + 게시판 CRUD 학습 | 위 기능 + **게시글 이미지 업로드** |
| 패키지 | `kculture` | `model` |
| 웹 루트 | `WebContent/` | `src/main/webapp/` (Maven 스타일) |
| Java 루트 | `src/kculture/` | `src/main/java/model/` |

같은 K-컬처 커뮤니티이지만, **kculture = 17에 이미지·업로드·더미 사진·문서가 붙은 버전**으로 보면 됩니다.

---

## 1. 한눈에 보는 차이

| 항목 | 17-Kculture-Platform | kculture |
|------|----------------------|----------|
| 게시글 이미지 | ❌ 없음 | ✅ `image_filename` + 파일 업로드 |
| 업로드 유틸 | ❌ | ✅ `UploadUtil.java` |
| Multipart | ❌ | ✅ `@MultipartConfig` on FrontController |
| 더미 JPG | ❌ | ✅ `uploads/dummy-*.jpg` (카테고리별) |
| 프론트 JS | ❌ (스타일만 JSP 내장) | ✅ `write.js` (5MB 사전 검사) |
| SQL | `schema.sql` 등 루트 | `META-INF/sql/` + `docs/` |
| 이미지 마이그레이션 | ❌ | ✅ `schema_post_image.sql` |
| 문서 | 상세정리·만드는순서 | 파일가이드·이미지업로드 설명 |

공통으로 있는 것: `*.do` FrontController, 회원·카테고리·게시글·댓글, list/view/write/edit/login/join.

---

## 2. 폴더 구조 비교

### 17-Kculture-Platform

```text
17-Kculture-Platform/
├── schema.sql
├── schema_add_categories.sql
├── schema_seed_dummy.sql
├── src/kculture/          ← 패키지 kculture
│   ├── FrontController.java
│   ├── *DAO / *DTO
│   └── DBConnection.java
└── WebContent/
    ├── *.jsp
    └── WEB-INF/web.xml
```

### kculture (바뀐·추가된 쪽)

```text
kculture/
├── docs/
│   ├── 프로젝트-파일-가이드.md
│   ├── 게시글-이미지-업로드.md
│   └── schema.sql
├── src/main/java/model/   ← 패키지 model
│   ├── FrontController.java   (+ @MultipartConfig, 업로드 분기)
│   ├── UploadUtil.java        ← 신규
│   ├── PostDTO.java           (+ imageFilename)
│   ├── PostDAO.java           (+ image 컬럼 매핑)
│   └── … (나머지 DAO/DTO는 역할 유사)
└── src/main/webapp/
    ├── write.jsp / edit.jsp / list.jsp / view.jsp  ← multipart·썸네일
    ├── write.js               ← 신규
    ├── uploads/               ← 신규 (더미 이미지 + 업로드 저장)
    │   ├── dummy-k-food.jpg
    │   ├── dummy-k-pop.jpg
    │   └── …
    └── META-INF/sql/
        ├── schema.sql         (+ image_filename, 더미에 파일명)
        ├── schema_post_image.sql
        └── schema_add_categories.sql
```

---

## 3. 바뀐·추가된 파일 목록 (kculture 기준)

### 신규 파일

| 파일 | 설명 |
|------|------|
| `model/UploadUtil.java` | Part 저장, 확장자·크기·MIME 검사, UUID 파일명, 삭제 |
| `write.js` | 글쓰기 폼에서 이미지 5MB 초과 시 submit 막기 |
| `uploads/dummy-*.jpg` | 카테고리별 샘플 이미지 (아래 표) |
| `uploads/.gitkeep` | 빈 폴더 유지 |
| `META-INF/sql/schema_post_image.sql` | 기존 DB에 `image_filename` 컬럼 추가 |
| `docs/게시글-이미지-업로드.md` | 업로드 기능 설명 |
| `docs/프로젝트-파일-가이드.md` | 파일별 역할 가이드 |

### 기능이 바뀐 기존 대응 파일

| 17 쪽 | kculture 쪽 | 바뀐 내용 |
|-------|-------------|-----------|
| `FrontController.java` | 동명 (`model`) | `@MultipartConfig`, write/edit/delete 시 이미지 저장·교체·삭제 |
| `PostDTO.java` | 동명 | `imageFilename` 필드 추가 |
| `PostDAO.java` | 동명 | INSERT/UPDATE/SELECT에 `image_filename` |
| `write.jsp` | 동명 | `enctype="multipart/form-data"`, `<input type="file" name="image">` |
| `edit.jsp` | 동명 | 미리보기, 이미지 제거 체크, multipart |
| `list.jsp` | 동명 | 썸네일 표시 |
| `view.jsp` | 동명 | 본문 위 이미지 표시 |
| `schema.sql` | `META-INF/sql/schema.sql` | `post.image_filename`, 더미에 `dummy-….jpg` 연결 |

패키지명만 `kculture` → `model`, 경로만 `WebContent` → `src/main/webapp`으로 바뀐 파일(Member*, Category*, Comment*, login/join 등)은 **역할은 거의 동일**합니다.

---

## 4. 이미지·업로드 차이 (핵심)

### DB

```text
17:  post ( … content, view_count, … )     ← 이미지 컬럼 없음
kculture: post ( … content, image_filename, view_count, … )
```

- DB에는 **파일명만** 저장 (예: `a1b2c3….jpg`)
- 실제 파일: `uploads/` 폴더

### 서버 처리 (kculture만)

```text
write.jsp (multipart)
  → writeProcess.do
  → request.getPart("image")
  → UploadUtil.savePostImage(…)
  → PostDAO.insert (image_filename)
```

- COS(`cos.jar`)가 아니라 **Servlet 3+ `Part` + `@MultipartConfig`**
- 최대 약 5MB, jpg/png/gif/webp

### 화면

| 화면 | 17 | kculture |
|------|----|----------|
| 목록 | 텍스트·아이콘만 | 있으면 썸네일 |
| 상세 | 본문만 | 상단 이미지 |
| 글쓰기/수정 | 제목·내용만 | + 파일 선택 |

---

## 5. 더미 이미지 파일 (`kculture/uploads/`)

| 파일명 | 용도(카테고리) |
|--------|----------------|
| `dummy-k-food.jpg` | 한식 |
| `dummy-k-pop.jpg` | 케이팝 |
| `dummy-k-drama.jpg` | 드라마 |
| `dummy-k-movie.jpg` | 한국영화 |
| `dummy-k-beauty.jpg` | K뷰티 |
| `dummy-k-fashion.jpg` | 패션 |
| `dummy-travel.jpg` | 여행 |
| `dummy-traditional.jpg` | 전통문화 |
| `dummy-festivals.jpg` | 축제 |
| `dummy-accommodation.jpg` | 숙소 |
| `dummy-shopping.jpg` | 쇼핑 |
| `dummy-nightlife.jpg` | 나이트라이프 |
| `dummy-k-gaming.jpg` | 게임 |
| `dummy-tips.jpg` | 팁 |

`schema.sql` 더미 `post`의 `image_filename`이 위 파일명과 연결되어, 목록·상세에서 바로 사진이 보입니다.  
**17에는 이 폴더·파일이 없습니다.**

---

## 6. 학습 관점 — 무엇을 먼저?

```text
1) 17-Kculture-Platform
   → *.do, DAO/DTO, 로그인, 글·댓글 CRUD

2) kculture
   → 같은 구조 위에
     · DB 컬럼 추가
     · Multipart / UploadUtil
     · list·view 썸네일
     · 더미 이미지로 화면 확인
```

17을 끝낸 뒤 kculture에서 **「바뀐 파일만」** 보면 이미지 기능을 빠르게 이해할 수 있습니다.

추천 읽기 순서 (kculture):

1. `docs/게시글-이미지-업로드.md`  
2. `UploadUtil.java`  
3. `FrontController`의 `writeProcess` / `editProcess`  
4. `write.jsp` · `list.jsp` · `view.jsp`  
5. `schema_post_image.sql` (이미 17 DB를 쓰는 경우)

---

## 7. 실행 시 주의

| | 17 | kculture |
|--|----|----------|
| 컨텍스트 예 | `/17-Kculture-Platform` 또는 프로젝트명 | `/kculture` 등 |
| 필수 JAR | MySQL Connector | 동일 (+ Servlet Part는 Tomcat 내장) |
| cos.jar | 불필요 | 불필요 (Part 사용) |
| 업로드 폴더 쓰기 | — | `uploads` 쓰기 권한 필요 |

기존 17용 DB만 있을 때 kculture로 올리려면:

```sql
-- schema_post_image.sql
ALTER TABLE post ADD COLUMN image_filename VARCHAR(255) DEFAULT NULL AFTER content;
```

그다음 더미 JPG를 `uploads/`에 두고, 필요 시 게시글 `image_filename`을 맞춥니다.

---

## 8. 요약 한 줄

> **17** = 텍스트 게시판 + Front Controller 연습  
> **kculture** = 17과 같은 MVC에 **게시글 이미지(업로드·더미 JPG·화면 표시)** 를 더한 버전  

바뀐 핵심 파일: `UploadUtil`, `FrontController`(Multipart), `PostDTO`/`PostDAO`, `write`/`edit`/`list`/`view`.jsp, `write.js`, `uploads/dummy-*.jpg`, `schema`(+`image_filename`).
