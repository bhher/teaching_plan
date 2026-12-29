# 2단계. Android 기초: 9. remember와 mutableStateOf

---

## 학습 목표
1. **상태(State)**와 **리컴포지션(Recomposition, 다시 그리기)**의 관계를 설명할 수 있다.
2. 일반 `var`로는 화면이 바뀌지 않는 이유를 이해한다.
3. `remember { mutableStateOf(...) }`와 `by` 문법으로 상태를 만들 수 있다.
4. 화면을 돌려도 값이 유지되는 `rememberSaveable`을 사용할 수 있다.
5. 상태를 부모로 끌어올리는 **상태 호이스팅**의 기본 형태를 안다.

---

## 핵심 개념

### Compose가 화면을 그리는 방식
- Compose는 Composable 함수를 **실행해서** 화면을 그립니다.
- 화면을 바꾸려면 함수를 **다시 실행**해야 합니다. 이것을 **리컴포지션**이라고 합니다.
- Compose는 **"상태(State)가 바뀌었을 때"** 그 상태를 읽는 Composable만 골라서 다시 실행합니다.

### 쉬운 비유: 전광판과 점수 기록원
- **Composable 함수** = 전광판에 숫자를 그리는 작업
- **상태(`mutableStateOf`)** = 기록원이 들고 있는 **공식 점수판**. 점수가 바뀌면 "전광판 다시 그려!"라고 **알려 줍니다.**
- **일반 `var`** = 개인 메모지. 숫자를 고쳐도 **아무에게도 알리지 않아서** 전광판이 그대로입니다.
- **`remember`** = 점수판을 **금고에 보관**. 전광판을 다시 그려도 점수판이 새것으로 바뀌지(0으로 초기화) 않습니다.

### 세 가지 경우 비교

| 코드 | 값 변경 | 화면 갱신 | 다시 그릴 때 값 유지 |
| --- | --- | --- | --- |
| `var count = 0` | O | **X** | X |
| `var count by mutableStateOf(0)` | O | O | **X** (매번 0으로 초기화) |
| `var count by remember { mutableStateOf(0) }` | O | O | O |

> 그래서 Composable 안의 상태는 **`remember` + `mutableStateOf`** 를 함께 씁니다.

---

## 문법 설명

### 1) 기본형 (`by` 사용, 권장)
```kotlin
var count by remember { mutableStateOf(0) }
count++              // 그냥 변수처럼 사용
Text("$count")
```
- import 4개: `getValue`, `setValue`, `mutableStateOf`, `remember`

### 2) `by` 없이 쓰기
```kotlin
val count = remember { mutableStateOf(0) }
count.value++        // .value로 접근
Text("${count.value}")
```
- 동작은 같습니다. `by`를 쓰면 `.value`를 생략할 수 있어 편합니다.

### 3) 타입별 상태
```kotlin
var name by remember { mutableStateOf("") }          // String
var isOn by remember { mutableStateOf(false) }       // Boolean
var count by remember { mutableIntStateOf(0) }       // Int 전용 (조금 더 효율적)
val todos = remember { mutableStateListOf<String>() } // 리스트 (11단원)
```

### 4) 화면 회전에도 유지: `rememberSaveable`
```kotlin
var count by rememberSaveable { mutableIntStateOf(0) }
```
- 화면을 가로로 돌리면 Activity가 **새로 만들어져서** `remember` 값이 사라집니다.
- `rememberSaveable`은 이때도 값을 유지합니다. 입력 폼, 카운터에 권장합니다.

### 5) 상태 호이스팅 (State Hoisting)
```kotlin
@Composable
fun CounterDisplay(count: Int, onIncrease: () -> Unit) {   // 상태 없는 부품
    Button(onClick = onIncrease) { Text("$count") }
}

@Composable
fun CounterScreen() {
    var count by remember { mutableIntStateOf(0) }          // 상태는 부모가 소유
    CounterDisplay(count = count, onIncrease = { count++ })
}
```
- 부품은 **값을 받아 보여주고, 이벤트를 위로 알리기만** 합니다.
- 상태는 부모가 가지고 관리합니다. → 부품 재사용이 쉬워지고, 여러 부품이 같은 상태를 공유할 수 있습니다.

### Java/XML 방식과 비교

| 구분 | XML + Java | Compose |
| --- | --- | --- |
| 값 변경 후 화면 갱신 | `textView.setText(String.valueOf(count));` 직접 호출 | 상태만 바꾸면 **자동** |
| 실수 가능성 | 갱신 코드를 빠뜨리면 화면과 값이 불일치 | 값과 화면이 항상 일치 |

---

## 코드 예제

- **파일 이름**: `MainActivity.kt`
- **위치**: `app/src/main/java/com/example/myfirstapp/MainActivity.kt`
- **방법**: 파일 내용을 전부 아래 코드로 교체

```kotlin
package com.example.myfirstapp

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Button
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.myfirstapp.ui.theme.MyFirstAppTheme

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            MyFirstAppTheme {
                Scaffold(modifier = Modifier.fillMaxSize()) { innerPadding ->
                    StateExamples(modifier = Modifier.padding(innerPadding))
                }
            }
        }
    }
}

@Composable
fun StateExamples(modifier: Modifier = Modifier) {
    Column(
        modifier = modifier
            .fillMaxSize()
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        BrokenCounter()
        HorizontalDivider()
        WorkingCounter()
        HorizontalDivider()
        LightSwitch()
        HorizontalDivider()
        HoistedCounterScreen()
    }
}

// 1. 동작하지 않는 카운터 (일반 var)
@Composable
fun BrokenCounter() {
    var count = 0
    Row(verticalAlignment = Alignment.CenterVertically) {
        Text("일반 var: $count", modifier = Modifier.weight(1f))
        Button(onClick = { count++ }) {
            Text("+1")
        }
    }
}

// 2. 동작하는 카운터 (rememberSaveable + mutableIntStateOf)
@Composable
fun WorkingCounter() {
    var count by rememberSaveable { mutableIntStateOf(0) }
    Row(verticalAlignment = Alignment.CenterVertically) {
        Text(
            text = "상태 사용: $count",
            modifier = Modifier.weight(1f),
            fontSize = 20.sp,
            fontWeight = FontWeight.Bold
        )
        OutlinedButton(onClick = { count = 0 }) {
            Text("초기화")
        }
        Button(onClick = { count++ }) {
            Text("+1")
        }
    }
}

// 3. Boolean 상태: 전등 스위치
@Composable
fun LightSwitch() {
    var isOn by remember { mutableStateOf(false) }
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .background(if (isOn) Color(0xFFFFF59D) else Color(0xFF424242))
            .padding(16.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Text(
            text = if (isOn) "불이 켜졌습니다 💡" else "불이 꺼졌습니다",
            color = if (isOn) Color.Black else Color.White,
            modifier = Modifier.weight(1f)
        )
        Switch(checked = isOn, onCheckedChange = { isOn = it })
    }
}

// 4. 상태 호이스팅: 상태 없는 부품
@Composable
fun ScoreBoard(teamName: String, score: Int, onScore: () -> Unit) {
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Text(teamName, fontWeight = FontWeight.Bold)
        Text("$score", fontSize = 32.sp)
        Button(onClick = onScore) {
            Text("득점")
        }
    }
}

// 4. 상태 호이스팅: 상태를 가진 부모
@Composable
fun HoistedCounterScreen() {
    var scoreA by rememberSaveable { mutableIntStateOf(0) }
    var scoreB by rememberSaveable { mutableIntStateOf(0) }

    Column(horizontalAlignment = Alignment.CenterHorizontally, modifier = Modifier.fillMaxWidth()) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceEvenly
        ) {
            ScoreBoard(teamName = "A팀", score = scoreA, onScore = { scoreA++ })
            ScoreBoard(teamName = "B팀", score = scoreB, onScore = { scoreB++ })
        }
        val result = when {
            scoreA > scoreB -> "A팀 우세"
            scoreB > scoreA -> "B팀 우세"
            else -> "동점"
        }
        Text("현재: $result")
    }
}

@Preview(showBackground = true)
@Composable
fun StateExamplesPreview() {
    MyFirstAppTheme {
        StateExamples()
    }
}
```

---

## 코드 한 줄씩 상세 설명

1. `var count = 0` (BrokenCounter)
   - 일반 변수입니다. 버튼을 누르면 값은 1, 2…로 바뀌지만 **Compose에 알리지 않아** 화면이 그대로 0입니다.
2. `var count by rememberSaveable { mutableIntStateOf(0) }`
   - `mutableIntStateOf(0)`: 값이 바뀌면 Compose에 알리는 Int 상태
   - `rememberSaveable`: 리컴포지션과 **화면 회전**에도 값을 보관
   - `by`: `.value` 없이 일반 변수처럼 사용
3. `Button(onClick = { count++ })`
   - 상태가 바뀌면 `count`를 읽는 `Text`가 **자동으로 다시 그려집니다.**
4. `OutlinedButton(onClick = { count = 0 })`
   - 상태에 새 값을 넣는 것만으로 화면이 초기화됩니다.
5. `var isOn by remember { mutableStateOf(false) }`
   - 켜짐/꺼짐 Boolean 상태입니다.
6. `.background(if (isOn) Color(...) else Color(...))`
   - 상태에 따라 배경색이 바뀝니다. 1단계 8단원 **`if` 식**을 Modifier 안에서도 씁니다.
7. `Switch(checked = isOn, onCheckedChange = { isOn = it })`
   - TextField와 같은 구조입니다. 보여줄 값(`checked`)과 바뀔 때 할 일(`onCheckedChange`)을 줍니다.
8. `fun ScoreBoard(teamName: String, score: Int, onScore: () -> Unit)`
   - **상태가 없는** 부품입니다. 점수는 받아서 보여주고, 득점 버튼이 눌리면 `onScore`로 부모에게 알리기만 합니다.
9. `Button(onClick = onScore)`
   - 받은 람다를 그대로 `onClick`에 넘깁니다.
10. `var scoreA by rememberSaveable { ... }`, `scoreB`
    - 상태는 부모(`HoistedCounterScreen`)가 가집니다. 그래서 두 점수를 **비교**하는 `result`를 부모가 계산할 수 있습니다.
11. `val result = when { ... }`
    - 상태가 바뀔 때마다 다시 계산됩니다. 1단계 8단원 `when` 그대로입니다.

---

## 실행 결과 (예상 화면)

```text
┌──────────────────────────────┐
│ 일반 var: 0            ( +1 )│  ← 아무리 눌러도 0
│──────────────────────────────│
│ 상태 사용: 5   [초기화] ( +1 )│  ← 누를 때마다 증가
│──────────────────────────────│
│ 불이 꺼졌습니다        ( ○─ )│  ← 스위치 켜면 노란 배경
│──────────────────────────────│
│      A팀          B팀         │
│       3            1          │
│    ( 득점 )     ( 득점 )      │
│         현재: A팀 우세         │
└──────────────────────────────┘
```
- 에뮬레이터를 **가로로 회전**(에뮬레이터 옆 회전 버튼)해도 `rememberSaveable`을 쓴 카운터와 점수는 유지되고, `remember`를 쓴 스위치는 꺼진 상태로 돌아갑니다.

---

## 따라 하기 실습 (3문제)

### 문제 1 (초급)
`-1`, `+1` 버튼과 숫자를 가진 카운터를 만드세요. 숫자가 **0 아래로 내려가지 않게** 하세요.

### 문제 2 (중급)
좋아요 버튼을 만드세요.
- 상태: `isLiked`(Boolean), `likeCount`(Int, 시작값 10)
- 누를 때마다 좋아요/취소가 토글되고, 개수가 +1/-1 됩니다.
- 버튼 글자: 좋아요 상태면 `"♥ 좋아요 취소"`, 아니면 `"♡ 좋아요"`

### 문제 3 (응용) — 상태 호이스팅
`QuantitySelector(quantity: Int, onMinus: () -> Unit, onPlus: () -> Unit)` 부품을 만들고, 부모 `OrderScreen`에서 상품 가격 4500원 × 수량으로 **총 금액**을 표시하세요. 수량은 1~10 사이로 제한합니다.

---

## 실습 정답 및 해설

> 예제 `MainActivity.kt`에 추가합니다. 필요한 import는 예제에 모두 있습니다.

### 문제 1 정답
```kotlin
@Composable
fun MinusPlusCounter() {
    var count by rememberSaveable { mutableIntStateOf(0) }
    Row(verticalAlignment = Alignment.CenterVertically) {
        Button(onClick = { if (count > 0) count-- }) {
            Text("-1")
        }
        Text("$count", fontSize = 24.sp, modifier = Modifier.padding(horizontal = 16.dp))
        Button(onClick = { count++ }) {
            Text("+1")
        }
    }
}
```
- **해설**: `onClick` 안에서 1단계 8단원 `if`로 조건을 검사합니다. `enabled = count > 0`으로 버튼을 비활성화하는 방법도 좋습니다.

### 문제 2 정답
```kotlin
@Composable
fun LikeToggleButton() {
    var isLiked by remember { mutableStateOf(false) }
    var likeCount by remember { mutableIntStateOf(10) }

    Column {
        Button(onClick = {
            if (isLiked) likeCount-- else likeCount++
            isLiked = !isLiked
        }) {
            Text(if (isLiked) "♥ 좋아요 취소" else "♡ 좋아요")
        }
        Text("좋아요 ${likeCount}개")
    }
}
```
- **해설**: `isLiked = !isLiked`는 Boolean을 뒤집는 **토글** 패턴입니다(1단계 7단원 `!`). 상태 두 개가 바뀌어도 화면은 한 번에 갱신됩니다.

### 문제 3 정답
```kotlin
@Composable
fun QuantitySelector(quantity: Int, onMinus: () -> Unit, onPlus: () -> Unit) {
    Row(verticalAlignment = Alignment.CenterVertically) {
        OutlinedButton(onClick = onMinus, enabled = quantity > 1) {
            Text("-")
        }
        Text("$quantity", fontSize = 20.sp, modifier = Modifier.padding(horizontal = 16.dp))
        OutlinedButton(onClick = onPlus, enabled = quantity < 10) {
            Text("+")
        }
    }
}

@Composable
fun OrderScreen() {
    val price = 4500
    var quantity by rememberSaveable { mutableIntStateOf(1) }

    Column(modifier = Modifier.padding(16.dp)) {
        Text("라떼 (${price}원)", fontWeight = FontWeight.Bold)
        QuantitySelector(
            quantity = quantity,
            onMinus = { quantity-- },
            onPlus = { quantity++ }
        )
        Text("총 금액: ${price * quantity}원", fontSize = 20.sp)
    }
}
```
- **해설**: `QuantitySelector`는 수량을 **직접 바꾸지 않고** 부모에게 알리기만 합니다. 그래서 부모가 같은 수량으로 총 금액을 계산할 수 있습니다. 범위 제한은 `enabled`로 처리했습니다.

---

## 초보자가 자주 하는 실수
1. **일반 `var`로 상태 관리** → 화면이 안 바뀝니다. `remember { mutableStateOf() }`.
2. **`remember` 빠뜨림** → 다시 그릴 때마다 초기값으로 돌아갑니다. Android Studio가 `Creating a state object during composition without using remember` 경고를 표시합니다.
3. **`by` 사용 시 import 누락** → `Type 'MutableState<Int>' has no method 'getValue'` 오류. `getValue`, `setValue` import.
4. **`val`로 선언하고 `by` 사용 후 값 변경** → `by`로 값을 바꾸려면 `var`여야 합니다.
5. **Composable 밖(일반 클래스, 전역)에서 `remember` 사용** → `remember`는 Composable 안에서만 호출할 수 있습니다.
6. **회전하면 값이 사라짐** → `rememberSaveable`로 바꿉니다.

---

## 강사 설명 포인트
- **BrokenCounter를 먼저 실행**하세요. "왜 안 바뀌지?"라는 궁금증이 생긴 뒤에 상태를 설명해야 머리에 남습니다.
- **"전광판과 공식 점수판"** 비유로 `mutableStateOf`(알림)와 `remember`(보관)의 역할을 **분리해서** 설명하세요.
- **회전 데모**로 `remember`와 `rememberSaveable`의 차이를 직접 보여주세요.
- **상태 호이스팅은 "부품은 보여주기만, 상태는 부모가"** 한 문장으로 정리하세요. 3단계 프로젝트에서 계속 씁니다.
- **1단계 연결**: 14단원 `Counter` 클래스의 `count++`가 화면과 연결된 것이 바로 오늘의 상태입니다.
- **다음 단원 연결**: 오늘 버튼 `onClick`, 스위치 `onCheckedChange`처럼 사용자의 행동에 반응하는 코드를 썼습니다. 다음 단원 **10. 클릭 이벤트**에서 다양한 이벤트 처리(카드 클릭, 길게 누르기, 체크박스, 입력 완료)를 정리합니다.
