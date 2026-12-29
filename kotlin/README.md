# Kotlin & Android 입문 (오늘 수업 자료)

**Android Studio**와 **Kotlin**으로 첫 안드로이드 앱을 만들어 보는 **4시간 수업** 자료입니다.

## 폴더 구조

```text
kotlin/
├─ README.md                         ← 현재 문서 (전체 안내 & 시간표)
├─ 00-설치방법.md                    ← Android Studio 설치, 에뮬레이터(AVD), 프로젝트 생성
├─ 01-오늘의-예제-설명.md            ← 교시별 문법 설명(안드로이드 연결) + 실습 문제
└─ examples/
   ├─ 01_VariablesAndTypes.kt        ← 1교시: 변수(val/var), 타입, 문자열 템플릿
   ├─ 02_ControlFlow.kt              ← 2교시: if, when, 반복문, 범위
   ├─ 03_FunctionsAndNullSafety.kt   ← 3교시: 함수, Null 안전성 (?, ?., ?:)
   ├─ 04_ClassAndCollections.kt      ← 3~4교시: data class, 리스트, 람다
   └─ 05_AndroidCounterScreen.kt     ← 4교시: 첫 안드로이드 앱 (Compose 카운터 & 인사)
├─ stage2-android/                   ← 2단계: Android Compose 기초 14단원
│  ├─ 01-프로젝트-생성.md
│  ├─ 02-파일-구조.md
│  ├─ 03-Composable-함수.md
│  ├─ 04-Text.md
│  ├─ 05-Button.md
│  ├─ 06-TextField.md
│  ├─ 07-Column-Row-Box.md
│  ├─ 08-Modifier.md
│  ├─ 09-remember-mutableStateOf.md
│  ├─ 10-클릭-이벤트.md
│  ├─ 11-LazyColumn.md
│  ├─ 12-화면-이동.md
│  ├─ 13-이미지-표시.md
│  └─ 14-입력과-계산.md
└─ stage3-projects/                  ← 3단계: 실습 프로젝트 4개
   ├─ 01-나이-계산기.md               ← 날짜 계산, 입력 검증
   ├─ 02-계산기.md                    ← 사칙연산, 0으로 나누기 처리, data class 상태
   ├─ 03-할일-목록.md                 ← 추가/완료/삭제, 필터
   └─ 04-메모장.md                    ← 화면 이동 + 저장(앱 재시작 후에도 유지)
```

## 단계별 과정

| 단계 | 내용 | 자료 |
| --- | --- | --- |
| 1단계 | Kotlin 문법 18단원 (출력, 변수, 조건문, 반복문, 컬렉션, 함수, Null 안전성, 클래스, 람다 등) | 수업 대화 자료 + `examples/` |
| 2단계 | Android Compose 기초 14단원 | `stage2-android/` |
| 3단계 | 실습 프로젝트 4개 | `stage3-projects/` |

- 2단계는 `stage2-android/01-프로젝트-생성.md`부터 순서대로 진행하고, 마지막 단원이 3단계 첫 프로젝트로 이어집니다.
- 각 단원/프로젝트에는 전체 코드, 줄별 설명, 실습 문제와 정답, 자주 하는 실수, 강사 설명 포인트가 들어 있습니다.

## 추천 수업 시간표 (총 4시간)

| 교시 | 시간 | 주제 | 참고 파일 |
| --- | --- | --- | --- |
| 1교시 | 50분 | Android Studio 설치 + 에뮬레이터(AVD) 준비 + Kotlin 변수/출력 | `00-설치방법.md`, `01_VariablesAndTypes.kt` |
| 2교시 | 50분 | 안드로이드에서 자주 쓰는 제어문(`if`, `when`, `for`) | `02_ControlFlow.kt` |
| 3교시 | 50분 | 함수, Null 안전성, `data class`와 컬렉션 | `03_FunctionsAndNullSafety.kt`, `04_ClassAndCollections.kt` |
| 4교시 | 50분 | 첫 안드로이드 앱 만들기 (버튼 클릭 카운터 + 이름 입력 인사) | `05_AndroidCounterScreen.kt` |

## 수업 진행 팁

- **1~3교시 문법 실습**은 Android Studio 설치/Gradle 동기화를 기다리는 동안 [Kotlin Playground](https://play.kotlinlang.org)에서 바로 실행하면 시간 낭비가 없습니다.
- **4교시 앱 실습**은 Android Studio에서 **Empty Activity (Compose)** 프로젝트를 만든 뒤 `MainActivity.kt`에 `05_AndroidCounterScreen.kt` 내용을 참고해 작성합니다.
