# 2단계. Android 기초: 3. @Composable 함수

---

## 학습 목표
1. `@Composable` 함수가 무엇인지 설명할 수 있다.
2. 직접 `@Composable` 함수를 만들고 `setContent`에서 호출할 수 있다.
3. 매개변수로 내용을 바꾸는 **재사용 가능한 화면 조각**을 만들 수 있다.
4. `@Preview`로 앱 실행 없이 화면을 미리 볼 수 있다.

---

## 핵심 개념

### @Composable 함수란?
- **화면의 한 조각을 그리는 함수**입니다.
- 함수 위에 `@Composable`(어노테이션)을 붙이면 Compose가 "이 함수는 화면을 그리는 함수"라고 인식합니다.
- 큰 화면도 **작은 Composable 함수를 조립**해서 만듭니다.

### 쉬운 비유: 레고 블록
- `Text`, `Button` = 기본 레고 블록 (Compose가 제공)
- 내가 만든 `ProfileCard()` = 블록 여러 개로 만든 **나만의 부품**
- 화면 전체 = 부품들을 조립한 **완성품**

### 일반 함수와 차이

| 구분 | 일반 함수 (1단계) | @Composable 함수 |
| --- | --- | --- |
| 표시 | 없음 | `@Composable` |
| 하는 일 | 계산 후 값 반환 | **화면에 UI를 그림** |
| 반환 | `Int`, `String` 등 | 보통 `Unit` (반환 없음) |
| 이름 규칙 | `camelCase` (`calculateAge`) | **대문자 시작** (`ProfileCard`) |
| 호출 위치 | 어디서나 | **다른 @Composable 안에서만** |

---

## 문법 설명

### 1) 기본 형태
```kotlin
@Composable
fun HelloText() {
    Text(text = "안녕하세요")
}
```

### 2) 매개변수 받기
```kotlin
@Composable
fun HelloText(name: String) {
    Text(text = "${name}님, 안녕하세요")
}
```

### 3) modifier 매개변수 관례
```kotlin
@Composable
fun HelloText(name: String, modifier: Modifier = Modifier) {
    Text(text = "${name}님, 안녕하세요", modifier = modifier)
}
```
- 재사용 부품은 `modifier: Modifier = Modifier`를 받는 것이 Compose 공식 관례입니다. (8단원 Modifier에서 자세히)

### 4) 미리보기
```kotlin
@Preview(showBackground = true)
@Composable
fun HelloTextPreview() {
    HelloText(name = "민수")
}
```
- 오른쪽 위 **Split** 또는 **Design** 버튼을 누르면 미리보기가 보입니다.
- Preview 함수는 **매개변수가 없어야** 합니다.

### Java/XML 방식과 비교

| 구분 | XML 방식 (예전) | Compose |
| --- | --- | --- |
| 화면 정의 | `activity_main.xml` | `@Composable` Kotlin 함수 |
| 부품 재사용 | `<include>`, 커스텀 View 클래스 | 함수 호출 |
| 값 연결 | `findViewById` 후 `setText()` | 매개변수로 전달 |

---

## 코드 예제

- **파일 이름**: `MainActivity.kt`
- **위치**: `app/src/main/java/com/example/myfirstapp/MainActivity.kt`
- **방법**: 파일 내용을 **전부 지우고** 아래 코드로 교체합니다.

```kotlin
package com.example.myfirstapp

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.tooling.preview.Preview
import com.example.myfirstapp.ui.theme.MyFirstAppTheme

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            MyFirstAppTheme {
                Scaffold(modifier = Modifier.fillMaxSize()) { innerPadding ->
                    ProfileScreen(modifier = Modifier.padding(innerPadding))
                }
            }
        }
    }
}

// 화면 전체: 작은 부품들을 조립
@Composable
fun ProfileScreen(modifier: Modifier = Modifier) {
    Column(modifier = modifier) {
        TitleText()
        ProfileLine(label = "이름", value = "홍길동")
        ProfileLine(label = "전공", value = "컴퓨터공학")
        ProfileLine(label = "관심 분야", value = "Android 앱 개발")
    }
}

// 부품 1: 제목
@Composable
fun TitleText() {
    Text(text = "내 프로필")
}

// 부품 2: "라벨: 값" 한 줄 (재사용)
@Composable
fun ProfileLine(label: String, value: String) {
    Text(text = "$label: $value")
}

// 미리보기
@Preview(showBackground = true)
@Composable
fun ProfileScreenPreview() {
    MyFirstAppTheme {
        ProfileScreen()
    }
}
```

---

## 코드 한 줄씩 상세 설명

1. `setContent { MyFirstAppTheme { Scaffold { ... } } }`
   - 앱이 켜지면 테마와 기본 뼈대 안에 `ProfileScreen`을 그립니다.
2. `ProfileScreen(modifier = Modifier.padding(innerPadding))`
   - 상태 표시줄에 가려지지 않게 여백을 넘겨줍니다.
3. `@Composable fun ProfileScreen(modifier: Modifier = Modifier)`
   - 화면 전체를 담당하는 Composable입니다. 이름이 대문자 `P`로 시작합니다.
4. `Column(modifier = modifier) { ... }`
   - 안에 있는 요소를 **세로로** 쌓습니다. 7단원에서 자세히 배웁니다.
5. `TitleText()`
   - 아래에서 만든 부품을 호출합니다. 호출 = 화면에 그리기입니다.
6. `ProfileLine(label = "이름", value = "홍길동")`
   - 같은 부품을 **값만 바꿔 세 번** 재사용합니다. 1단계 11단원 함수 재사용과 같은 원리입니다.
7. `@Composable fun ProfileLine(label: String, value: String)`
   - 매개변수로 받은 값으로 `"이름: 홍길동"` 같은 글자를 그립니다.
8. `@Preview(showBackground = true)`
   - `showBackground = true`는 미리보기 배경을 흰색으로 보여줍니다.
9. `MyFirstAppTheme { ProfileScreen() }`
   - 미리보기에도 테마를 씌워야 실제 앱과 같은 색/글꼴로 보입니다.

---

## 실행 결과 (예상 화면)

```text
┌──────────────────────────┐
│ 12:00                    │
│내 프로필                  │
│이름: 홍길동               │
│전공: 컴퓨터공학           │
│관심 분야: Android 앱 개발  │
│                          │
│                          │
└──────────────────────────┘
```
- 아직 글자 크기, 여백이 없어 소박합니다. 4단원(Text)과 8단원(Modifier)에서 꾸밉니다.

---

## 따라 하기 실습 (3문제)

### 문제 1 (초급)
`ProfileLine`을 한 번 더 호출해 `"취미: 독서"`를 추가하세요.

### 문제 2 (중급)
`Footer(message: String)` Composable을 만들어 화면 맨 아래에 `"오늘도 화이팅!"`을 표시하세요.

### 문제 3 (응용)
`FruitList(fruits: List<String>)` Composable을 만들어, 리스트의 각 과일을 `"- 사과"` 형태로 한 줄씩 표시하세요. (1단계 18단원 `forEach` 활용)

---

## 실습 정답 및 해설

> 아래 코드는 모두 위 예제 `MainActivity.kt`에 추가합니다. 필요한 import는 예제에 이미 있습니다.

### 문제 1 정답
```kotlin
@Composable
fun ProfileScreen(modifier: Modifier = Modifier) {
    Column(modifier = modifier) {
        TitleText()
        ProfileLine(label = "이름", value = "홍길동")
        ProfileLine(label = "전공", value = "컴퓨터공학")
        ProfileLine(label = "관심 분야", value = "Android 앱 개발")
        ProfileLine(label = "취미", value = "독서")
    }
}
```
- **해설**: 부품을 만들어 두면 한 줄 추가로 끝납니다.

### 문제 2 정답
```kotlin
@Composable
fun Footer(message: String) {
    Text(text = message)
}

@Composable
fun ProfileScreen(modifier: Modifier = Modifier) {
    Column(modifier = modifier) {
        TitleText()
        ProfileLine(label = "이름", value = "홍길동")
        ProfileLine(label = "전공", value = "컴퓨터공학")
        ProfileLine(label = "관심 분야", value = "Android 앱 개발")
        Footer(message = "오늘도 화이팅!")
    }
}
```
- **해설**: Column 안에서 **호출한 순서대로** 위에서 아래로 그려집니다.

### 문제 3 정답
```kotlin
@Composable
fun FruitList(fruits: List<String>) {
    Column {
        fruits.forEach { fruit ->
            Text(text = "- $fruit")
        }
    }
}

@Preview(showBackground = true)
@Composable
fun FruitListPreview() {
    MyFirstAppTheme {
        FruitList(fruits = listOf("사과", "바나나", "포도"))
    }
}
```
- **해설**: Composable 안에서 `forEach`, `if` 같은 **일반 Kotlin 문법을 그대로** 쓸 수 있습니다. 항목이 많으면 11단원의 `LazyColumn`을 씁니다.

---

## 초보자가 자주 하는 실수
1. **`@Composable` 누락**
   - `Text`를 호출하면 `@Composable invocations can only happen from the context of a @Composable function` 오류.
2. **일반 함수(예: 버튼 클릭 처리 안)에서 Composable 호출**
   - Composable은 Composable 안에서만 호출할 수 있습니다. 클릭 시 화면을 바꾸려면 9단원의 **상태**를 바꿉니다.
3. **Preview 함수에 매개변수 추가**
   - `@Preview fun MyPreview(name: String)` → 미리보기가 표시되지 않습니다.
4. **`Text` import 오류**
   - `androidx.compose.material3.Text`를 import해야 합니다. 다른 `Text`를 고르면 오류가 납니다.
5. **이름을 소문자로 시작**
   - 오류는 아니지만 Android Studio가 경고합니다. Composable은 **명사형, 대문자 시작**(`ProfileCard`)이 관례입니다.

---

## 강사 설명 포인트
- **레고 비유**를 쓰고, `ProfileLine`을 여러 번 호출하는 장면에서 "부품을 만들면 재사용이 쉽다"를 강조하세요.
- **Preview를 적극 활용**하게 하세요. 에뮬레이터 실행보다 훨씬 빠르게 결과를 볼 수 있습니다.
- **"Composable은 반환하지 않고 그린다"**를 1단계 12단원 `Unit`과 연결하세요.
- **다음 단원 연결**: 지금 글자는 모두 작고 검은색입니다. 다음 단원 **4. Text**에서 글자 크기, 굵기, 색상, 정렬을 바꿔 봅니다.
