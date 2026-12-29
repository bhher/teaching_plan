# 2단계. Android 기초: 8. Modifier

---

## 학습 목표
1. `Modifier`가 무엇이고 왜 체이닝(`.`으로 연결)하는지 설명할 수 있다.
2. 크기(`size`, `width`, `height`, `fillMaxWidth`), 여백(`padding`)을 지정할 수 있다.
3. `background`, `border`, `clip`과 모양(`RoundedCornerShape`, `CircleShape`)으로 꾸밀 수 있다.
4. **Modifier 순서에 따라 결과가 달라진다**는 것을 이해한다.
5. `clickable`, `verticalScroll`로 동작을 추가할 수 있다.

---

## 핵심 개념

### Modifier란?
- Composable의 **크기, 여백, 배경, 테두리, 클릭 동작** 등을 꾸미는 도구입니다.
- 거의 모든 Composable이 `modifier` 매개변수를 받습니다.

### 쉬운 비유: 선물 포장
- 선물(Text, Button 등)을 **한 겹씩 포장**합니다.
- `padding` = 뽁뽁이(완충재), `background` = 포장지, `border` = 리본, `clip` = 상자 모양 자르기
- **포장 순서가 바뀌면 결과도 달라집니다.**
  - 뽁뽁이 → 포장지: 포장지가 뽁뽁이까지 감싸서 **크게** 보임
  - 포장지 → 뽁뽁이: 포장지는 작고, 바깥에 **투명한 여백**이 생김

### 순서가 중요한 예

```kotlin
// A: 배경을 먼저 칠하고 안쪽 여백
Modifier.background(Color.Yellow).padding(16.dp)
// B: 바깥 여백을 먼저 주고 배경
Modifier.padding(16.dp).background(Color.Yellow)
```
```text
A                      B
┌──────────────┐       
│██████████████│        ┌────────┐
│██  글자   ██│        │██글자██│   ← 노란색이 글자에 딱 붙음
│██████████████│        └────────┘
└──────────────┘       (바깥 16dp는 투명)
노란색 안에 여백
```
> **규칙**: Modifier는 **위(앞)에서 아래(뒤)로** 차례대로 적용됩니다.

### 자주 쓰는 Modifier

| 분류 | Modifier | 예시 |
| --- | --- | --- |
| 크기 | `size`, `width`, `height` | `Modifier.size(100.dp)` |
| 크기 | `fillMaxWidth`, `fillMaxHeight`, `fillMaxSize` | `Modifier.fillMaxWidth(0.5f)` (절반) |
| 여백 | `padding` | `padding(16.dp)`, `padding(horizontal = 8.dp)` |
| 꾸미기 | `background` | `background(Color.Yellow, RoundedCornerShape(8.dp))` |
| 꾸미기 | `border` | `border(2.dp, Color.Blue, CircleShape)` |
| 꾸미기 | `clip` | `clip(RoundedCornerShape(16.dp))` |
| 동작 | `clickable` | `clickable { count++ }` |
| 동작 | `verticalScroll` | `verticalScroll(rememberScrollState())` |
| 배치 | `weight`, `align` | Row/Column/Box 안에서만 |

---

## 문법 설명

### 1) 체이닝
```kotlin
Text(
    text = "카드",
    modifier = Modifier
        .fillMaxWidth()
        .padding(8.dp)
        .background(Color(0xFFE8F5E9), RoundedCornerShape(12.dp))
        .padding(16.dp)
)
```
- 한 줄에 하나씩 쓰면 순서가 잘 보입니다.
- `padding`을 **두 번** 쓰는 것은 흔한 패턴입니다. (바깥 여백 + 안쪽 여백)

### 2) 매개변수로 받은 modifier 이어 쓰기
```kotlin
@Composable
fun MyCard(modifier: Modifier = Modifier) {
    Text("카드", modifier = modifier.padding(16.dp))
}
```
- 밖에서 받은 `modifier`에 **이어서** 붙입니다. 새로 `Modifier.`로 시작하면 밖에서 준 설정이 무시됩니다.

### 3) 모양
- `RoundedCornerShape(12.dp)`: 모서리가 둥근 사각형
- `CircleShape`: 원 (정사각형 크기에 적용하면 완전한 원)

---

## 코드 예제

- **파일 이름**: `MainActivity.kt`
- **위치**: `app/src/main/java/com/example/myfirstapp/MainActivity.kt`
- **방법**: 파일 내용을 전부 아래 코드로 교체

```kotlin
package com.example.myfirstapp

import android.os.Bundle
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import com.example.myfirstapp.ui.theme.MyFirstAppTheme

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            MyFirstAppTheme {
                Scaffold(modifier = Modifier.fillMaxSize()) { innerPadding ->
                    ModifierExamples(modifier = Modifier.padding(innerPadding))
                }
            }
        }
    }
}

@Composable
fun ModifierExamples(modifier: Modifier = Modifier) {
    val context = LocalContext.current

    Column(
        modifier = modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        // 1. 크기
        Text("1. 크기", fontWeight = FontWeight.Bold)
        Box(modifier = Modifier.size(80.dp).background(Color(0xFFEF9A9A)))
        Box(modifier = Modifier.fillMaxWidth(0.5f).height(40.dp).background(Color(0xFF90CAF9)))

        // 2. 순서 비교
        Text("2. 순서 비교", fontWeight = FontWeight.Bold)
        Text(
            text = "배경 → 여백",
            modifier = Modifier
                .background(Color.Yellow)
                .padding(16.dp)
        )
        Text(
            text = "여백 → 배경",
            modifier = Modifier
                .padding(16.dp)
                .background(Color.Yellow)
        )

        // 3. 둥근 모서리, 테두리
        Text("3. 모양과 테두리", fontWeight = FontWeight.Bold)
        Text(
            text = "둥근 카드",
            modifier = Modifier
                .fillMaxWidth()
                .background(Color(0xFFE8F5E9), RoundedCornerShape(12.dp))
                .padding(16.dp)
        )
        Text(
            text = "테두리 카드",
            modifier = Modifier
                .fillMaxWidth()
                .border(2.dp, Color(0xFF1E88E5), RoundedCornerShape(12.dp))
                .padding(16.dp)
        )

        // 4. 원형 프로필
        Text("4. 원형", fontWeight = FontWeight.Bold)
        Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            Box(
                modifier = Modifier
                    .size(64.dp)
                    .clip(CircleShape)
                    .background(Color(0xFFCE93D8)),
                contentAlignment = Alignment.Center
            ) {
                Text("A", color = Color.White)
            }
            Box(
                modifier = Modifier
                    .size(64.dp)
                    .border(3.dp, Color(0xFFFF7043), CircleShape)
                    .padding(6.dp)
                    .clip(CircleShape)
                    .background(Color(0xFFFFCC80)),
                contentAlignment = Alignment.Center
            ) {
                Text("B")
            }
        }

        // 5. clickable
        Text("5. 클릭 가능한 카드", fontWeight = FontWeight.Bold)
        Text(
            text = "이 카드를 눌러 보세요",
            modifier = Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(12.dp))
                .background(Color(0xFFFFF9C4))
                .clickable {
                    Toast.makeText(context, "카드를 눌렀습니다.", Toast.LENGTH_SHORT).show()
                }
                .padding(16.dp)
        )

        // 6. 스크롤 확인용 항목
        Text("6. 스크롤", fontWeight = FontWeight.Bold)
        for (i in 1..10) {
            Text("스크롤 항목 $i")
        }
    }
}

@Preview(showBackground = true)
@Composable
fun ModifierExamplesPreview() {
    MyFirstAppTheme {
        ModifierExamples()
    }
}
```

---

## 코드 한 줄씩 상세 설명

1. `.verticalScroll(rememberScrollState())`
   - 내용이 화면보다 길면 위아래로 스크롤할 수 있게 합니다. `rememberScrollState()`는 스크롤 위치를 기억합니다.
2. `Modifier.size(80.dp)`
   - 가로 80dp, 세로 80dp 정사각형입니다.
3. `Modifier.fillMaxWidth(0.5f)`
   - 부모 폭의 **50%** 만 차지합니다.
4. `.background(Color.Yellow).padding(16.dp)`
   - 배경을 먼저 칠한 영역 **안에** 여백이 생겨 노란 상자가 큽니다.
5. `.padding(16.dp).background(Color.Yellow)`
   - 바깥 여백을 먼저 주고 남은 영역만 칠해서 노란색이 글자에 딱 붙습니다.
6. `.background(Color(0xFFE8F5E9), RoundedCornerShape(12.dp))`
   - 배경에 모양을 함께 주면 모서리가 둥근 배경이 됩니다.
7. `.border(2.dp, Color(0xFF1E88E5), RoundedCornerShape(12.dp))`
   - 두께 2dp 파란 테두리를 둥근 모양으로 그립니다.
8. `.size(64.dp).clip(CircleShape).background(...)`
   - 정사각형을 원 모양으로 자른 뒤 배경을 칠합니다. `clip`이 `background`보다 **앞에** 와야 원형 배경이 됩니다.
9. 두 번째 원: `border → padding → clip → background`
   - 바깥 테두리, 그 안의 6dp 틈, 안쪽 원 배경 순서로 포장한 결과 **이중 원**이 됩니다. 순서 개념을 확인하는 좋은 예입니다.
10. `.clip(...).background(...).clickable { ... }.padding(16.dp)`
    - `clickable`을 `padding` **앞에** 두면 여백까지 포함한 카드 전체가 눌립니다. 누를 때 물결(ripple) 효과도 둥근 모양 안에서만 보입니다.
11. `for (i in 1..10) { Text(...) }`
    - Composable 안에서도 `for`를 그대로 쓸 수 있습니다. 항목이 많아 스크롤을 확인할 수 있습니다.

---

## 실행 결과 (예상 화면)

```text
┌──────────────────────────────┐
│ 1. 크기                       │
│ ████ (분홍 정사각형)          │
│ ██████████ (파랑, 화면 절반)   │
│ 2. 순서 비교                  │
│ ┌──────────────┐             │
│ │  배경 → 여백  │ (큰 노랑)    │
│ └──────────────┘             │
│    [여백 → 배경] (작은 노랑)   │
│ 3. 모양과 테두리              │
│ ╭────────────────────────╮   │
│ │ 둥근 카드 (연두)        │   │
│ ╰────────────────────────╯   │
│ ╭────────────────────────╮   │
│ │ 테두리 카드 (파란 선)   │   │
│ ╰────────────────────────╯   │
│ 4. 원형   (A)  ((B))          │
│ 5. 클릭 가능한 카드           │
│ ╭ 이 카드를 눌러 보세요 ─╮    │ ← 누르면 Toast
│ 6. 스크롤                     │
│ 스크롤 항목 1 ...  (아래로 스크롤)│
└──────────────────────────────┘
```

---

## 따라 하기 실습 (3문제)

### 문제 1 (초급)
가로 200dp, 세로 100dp, 주황색(`Color(0xFFFFB74D)`) 배경, 모서리 16dp 둥근 Box를 만들고 가운데에 `"버튼 아님"` 글자를 넣으세요.

### 문제 2 (중급)
태그 칩 `Tag(text: String)`을 만드세요.
- 둥근 모서리(50dp로 알약 모양), 연한 파랑 배경, 좌우 12dp·상하 6dp 안쪽 여백
- `Row`에 `#Kotlin`, `#Android`, `#Compose` 세 개를 8dp 간격으로 배치

### 문제 3 (응용)
클릭하면 Toast를 띄우는 메뉴 카드 `MenuCard(title: String, description: String)`를 만드세요.
- 화면 폭 가득, 바깥 여백 8dp, 회색 테두리 1dp, 둥근 모서리 12dp, 안쪽 여백 16dp
- 제목 굵게, 설명 회색
- 카드 **전체**(테두리 안쪽 전부)가 눌려야 함

---

## 실습 정답 및 해설

> 예제 `MainActivity.kt`에 추가합니다. 필요한 import는 예제에 모두 있습니다.

### 문제 1 정답
```kotlin
@Composable
fun OrangeBox() {
    Box(
        modifier = Modifier
            .size(width = 200.dp, height = 100.dp)
            .background(Color(0xFFFFB74D), RoundedCornerShape(16.dp)),
        contentAlignment = Alignment.Center
    ) {
        Text("버튼 아님")
    }
}
```
- **해설**: `size(width = ..., height = ...)`로 가로세로를 따로 지정할 수 있습니다.

### 문제 2 정답
```kotlin
@Composable
fun Tag(text: String) {
    Text(
        text = text,
        modifier = Modifier
            .background(Color(0xFFE3F2FD), RoundedCornerShape(50.dp))
            .padding(horizontal = 12.dp, vertical = 6.dp)
    )
}

@Composable
fun TagRow() {
    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
        Tag("#Kotlin")
        Tag("#Android")
        Tag("#Compose")
    }
}
```
- **해설**: 배경 **다음에** 안쪽 여백을 줘야 글자 주변까지 배경이 칠해집니다. 모서리를 크게 주면 알약 모양이 됩니다.

### 문제 3 정답
```kotlin
@Composable
fun MenuCard(title: String, description: String) {
    val context = LocalContext.current
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .padding(8.dp)
            .clip(RoundedCornerShape(12.dp))
            .border(1.dp, Color.Gray, RoundedCornerShape(12.dp))
            .clickable {
                Toast.makeText(context, "$title 선택", Toast.LENGTH_SHORT).show()
            }
            .padding(16.dp)
    ) {
        Text(title, fontWeight = FontWeight.Bold)
        Text(description, color = Color.Gray)
    }
}

@Preview(showBackground = true)
@Composable
fun MenuCardPreview() {
    MyFirstAppTheme {
        MenuCard(title = "아메리카노", description = "깔끔하고 진한 커피")
    }
}
```
- **해설**: 순서가 핵심입니다. 바깥 여백(`padding 8`) → 모양 자르기(`clip`) → 테두리 → **클릭** → 안쪽 여백(`padding 16`). `clickable`이 안쪽 여백보다 앞에 있어서 카드 전체가 눌리고, `clip` 덕분에 물결 효과가 둥근 모서리 밖으로 넘치지 않습니다.

---

## 초보자가 자주 하는 실수
1. **순서 때문에 의도와 다른 모양**
   - 배경이 작게 칠해짐 → `background`를 `padding`보다 앞으로.
   - 원형이 안 됨 → `clip(CircleShape)`을 `background`보다 앞으로.
2. **받은 `modifier`를 무시**
   - `fun MyCard(modifier: Modifier = Modifier) { Text(..., modifier = Modifier.padding(8.dp)) }` → 밖에서 준 설정이 사라집니다. `modifier.padding(8.dp)`로 이어 쓰세요.
3. **`clip` import 오류** → `androidx.compose.ui.draw.clip`
4. **`verticalScroll`과 `LazyColumn`을 함께 사용** → 오류(무한 높이). 긴 목록은 11단원의 `LazyColumn`만 씁니다.
5. **`clickable` 영역이 너무 작음** → `clickable`을 안쪽 `padding`보다 앞에 두세요.

---

## 강사 설명 포인트
- **"선물 포장 순서"** 비유와 함께 **순서 비교 예제**를 꼭 실행해서 보여주세요. Modifier 단원에서 가장 중요한 장면입니다.
- **Modifier는 1단계 18단원의 체이닝**과 같은 모양입니다. "위에서 아래로 읽으면 적용 순서"라고 연결하세요.
- 학생이 레이아웃 문제를 겪으면 **배경색을 칠해서 범위 확인**하는 습관을 들이게 하세요.
- **다음 단원 연결**: 6단원에서 입력창을 위해 `remember { mutableStateOf("") }`를 "일단" 썼습니다. 다음 단원 **9. remember와 mutableStateOf**에서 Compose가 화면을 다시 그리는 원리와 상태의 정체를 제대로 배웁니다.
