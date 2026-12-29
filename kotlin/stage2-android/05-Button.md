# 2단계. Android 기초: 5. Button

---

## 학습 목표
1. `Button`의 구조(`onClick` + 내용 람다)를 설명할 수 있다.
2. `Button`, `OutlinedButton`, `TextButton`, `FilledTonalButton`, `ElevatedButton`을 상황에 맞게 고를 수 있다.
3. `enabled`로 버튼을 비활성화할 수 있다.
4. `ButtonDefaults.buttonColors`로 버튼 색을 바꿀 수 있다.
5. 버튼을 누르면 `Toast` 메시지를 띄울 수 있다.

---

## 핵심 개념

### Button의 구조
```kotlin
Button(onClick = { /* 눌렀을 때 할 일 */ }) {
    Text("버튼 글자")   // 버튼 안에 그릴 내용
}
```
- `onClick` = 눌렀을 때 실행할 **람다** (1단계 17단원)
- 뒤의 `{ }` = 버튼 **안에 그릴 내용**을 담은 트레일링 람다

### 쉬운 비유: 엘리베이터 버튼
- 버튼 겉모양(`Text("5층")`)과 눌렀을 때 동작(`onClick = { 5층으로 이동 }`)이 **따로** 정해집니다.
- 고장 난 버튼은 눌러도 반응이 없습니다 → `enabled = false`

### 버튼 종류 (Material 3)

| 종류 | 모양 | 언제 쓰나 |
| --- | --- | --- |
| `Button` | 색이 꽉 찬 버튼 | 가장 중요한 동작 (저장, 확인) |
| `FilledTonalButton` | 연한 색 채움 | 중간 중요도 |
| `ElevatedButton` | 그림자 있는 버튼 | 배경과 구분이 필요할 때 |
| `OutlinedButton` | 테두리만 | 보조 동작 (취소, 초기화) |
| `TextButton` | 글자만 | 가장 약한 동작 (더보기, 건너뛰기) |

---

## 문법 설명

### 1) 기본 버튼 + Toast
```kotlin
val context = LocalContext.current
Button(onClick = {
    Toast.makeText(context, "눌렀습니다!", Toast.LENGTH_SHORT).show()
}) {
    Text("눌러 보세요")
}
```
- `Toast`는 화면 아래에 잠깐 떴다가 사라지는 메시지입니다.
- `LocalContext.current`는 Toast를 띄우는 데 필요한 **현재 화면 정보(Context)**입니다. Composable 안에서 가져옵니다.

### 2) 비활성화
```kotlin
Button(onClick = { }, enabled = false) { Text("사용 불가") }
```

### 3) 색상 바꾸기
```kotlin
Button(
    onClick = { },
    colors = ButtonDefaults.buttonColors(
        containerColor = Color(0xFFE53935),  // 배경색
        contentColor = Color.White           // 글자색
    )
) { Text("삭제") }
```

### 4) 버튼 안에 여러 요소
- 내용 람다는 **가로(Row) 방향**으로 배치됩니다. `Text` 두 개를 넣으면 나란히 놓입니다.

### Java/XML 방식과 비교

| 구분 | XML + Java | Compose |
| --- | --- | --- |
| 버튼 정의 | `<Button android:text="확인" .../>` | `Button(onClick = {...}) { Text("확인") }` |
| 클릭 처리 | `findViewById` 후 `setOnClickListener(...)` | `onClick = { ... }` |
| 비활성화 | `button.setEnabled(false)` | `enabled = false` |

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
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.ElevatedButton
import androidx.compose.material3.FilledTonalButton
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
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
                    ButtonExamples(modifier = Modifier.padding(innerPadding))
                }
            }
        }
    }
}

@Composable
fun ButtonExamples(modifier: Modifier = Modifier) {
    val context = LocalContext.current

    Column(modifier = modifier.padding(16.dp)) {
        // 1. 기본 버튼
        Button(onClick = {
            Toast.makeText(context, "기본 버튼을 눌렀습니다.", Toast.LENGTH_SHORT).show()
        }) {
            Text("Button")
        }

        Spacer(modifier = Modifier.height(8.dp))

        // 2. 다양한 버튼 종류
        FilledTonalButton(onClick = {
            Toast.makeText(context, "FilledTonalButton", Toast.LENGTH_SHORT).show()
        }) {
            Text("FilledTonalButton")
        }

        ElevatedButton(onClick = {
            Toast.makeText(context, "ElevatedButton", Toast.LENGTH_SHORT).show()
        }) {
            Text("ElevatedButton")
        }

        OutlinedButton(onClick = {
            Toast.makeText(context, "OutlinedButton", Toast.LENGTH_SHORT).show()
        }) {
            Text("OutlinedButton")
        }

        TextButton(onClick = {
            Toast.makeText(context, "TextButton", Toast.LENGTH_SHORT).show()
        }) {
            Text("TextButton")
        }

        Spacer(modifier = Modifier.height(8.dp))

        // 3. 비활성화 버튼
        Button(onClick = { }, enabled = false) {
            Text("비활성화된 버튼")
        }

        Spacer(modifier = Modifier.height(8.dp))

        // 4. 색상 변경 버튼
        Button(
            onClick = {
                Toast.makeText(context, "삭제되었습니다.", Toast.LENGTH_SHORT).show()
            },
            colors = ButtonDefaults.buttonColors(
                containerColor = Color(0xFFE53935),
                contentColor = Color.White
            )
        ) {
            Text("삭제")
        }

        Spacer(modifier = Modifier.height(8.dp))

        // 5. 화면 폭 가득 찬 버튼
        Button(
            onClick = {
                Toast.makeText(context, "저장했습니다.", Toast.LENGTH_SHORT).show()
            },
            modifier = Modifier.fillMaxWidth()
        ) {
            Text("저장하기")
        }
    }
}

@Preview(showBackground = true)
@Composable
fun ButtonExamplesPreview() {
    MyFirstAppTheme {
        ButtonExamples()
    }
}
```

---

## 코드 한 줄씩 상세 설명

1. `val context = LocalContext.current`
   - Toast를 띄우려면 Context가 필요합니다. Composable 함수 **맨 위에서 한 번** 가져옵니다.
2. `Button(onClick = { ... }) { Text("Button") }`
   - `onClick` 람다는 **누를 때마다** 실행됩니다. 뒤의 람다는 버튼 안의 글자입니다.
3. `Toast.makeText(context, "...", Toast.LENGTH_SHORT).show()`
   - 메시지를 만들고(`makeText`) 보여줍니다(`show`). `.show()`를 빼먹으면 아무것도 안 보입니다.
   - `LENGTH_SHORT`는 약 2초, `LENGTH_LONG`은 약 3.5초입니다.
4. `Spacer(modifier = Modifier.height(8.dp))`
   - 버튼 사이에 8dp 빈 공간을 둡니다.
5. `FilledTonalButton`, `ElevatedButton`, `OutlinedButton`, `TextButton`
   - 사용법은 모두 `Button`과 같고 **모양만** 다릅니다.
6. `enabled = false`
   - 회색으로 표시되고 눌러도 `onClick`이 실행되지 않습니다.
7. `ButtonDefaults.buttonColors(containerColor = ..., contentColor = ...)`
   - 배경색과 글자색을 바꿉니다. 삭제처럼 위험한 동작은 빨간색으로 강조합니다.
8. `modifier = Modifier.fillMaxWidth()`
   - 버튼을 화면 폭만큼 늘립니다. 로그인, 저장 같은 주요 버튼에 자주 씁니다.

---

## 실행 결과 (예상 화면)

```text
┌──────────────────────────────┐
│ ( Button )                   │  ← 보라색 채움
│                              │
│ ( FilledTonalButton )        │  ← 연한 보라
│ ( ElevatedButton )           │  ← 그림자
│ [ OutlinedButton ]           │  ← 테두리
│   TextButton                 │  ← 글자만
│                              │
│ ( 비활성화된 버튼 )           │  ← 회색, 눌러도 반응 없음
│                              │
│ ( 삭제 )                     │  ← 빨간 배경, 흰 글씨
│                              │
│ (          저장하기          )│  ← 화면 폭 가득
│                              │
│      ┌──────────────┐        │
│      │ 저장했습니다. │        │  ← 누르면 Toast
│      └──────────────┘        │
└──────────────────────────────┘
```

---

## 따라 하기 실습 (3문제)

### 문제 1 (초급)
`"좋아요"` 버튼을 만들고, 누르면 `"좋아요를 눌렀습니다 ❤"` Toast를 띄우세요.

### 문제 2 (중급)
`"확인"`(Button)과 `"취소"`(OutlinedButton) 두 버튼을 만들고 각각 다른 Toast를 띄우세요. 취소 버튼 글자는 회색으로 하세요.

### 문제 3 (응용)
버튼 정보를 매개변수로 받는 재사용 Composable `ActionButton(label: String, message: String, isDanger: Boolean = false)`을 만드세요.
- 누르면 `message`를 Toast로 표시
- `isDanger`가 `true`면 빨간 배경
- 화면 폭 가득
- `ActionButton("저장", "저장했습니다.")`, `ActionButton("탈퇴", "탈퇴 처리되었습니다.", isDanger = true)`

---

## 실습 정답 및 해설

> 예제 `MainActivity.kt`에 추가합니다. 필요한 import는 예제에 모두 있습니다.

### 문제 1 정답
```kotlin
@Composable
fun LikeButton() {
    val context = LocalContext.current
    Button(onClick = {
        Toast.makeText(context, "좋아요를 눌렀습니다 ❤", Toast.LENGTH_SHORT).show()
    }) {
        Text("좋아요")
    }
}
```

### 문제 2 정답
```kotlin
@Composable
fun ConfirmCancelButtons() {
    val context = LocalContext.current
    Column {
        Button(onClick = {
            Toast.makeText(context, "확인했습니다.", Toast.LENGTH_SHORT).show()
        }) {
            Text("확인")
        }
        OutlinedButton(onClick = {
            Toast.makeText(context, "취소했습니다.", Toast.LENGTH_SHORT).show()
        }) {
            Text("취소", color = Color.Gray)
        }
    }
}
```
- **해설**: 버튼 내용 람다 안의 `Text`에 `color`를 직접 줄 수 있습니다. 두 버튼을 가로로 놓는 법은 7단원(Row)에서 배웁니다.

### 문제 3 정답
```kotlin
@Composable
fun ActionButton(label: String, message: String, isDanger: Boolean = false) {
    val context = LocalContext.current
    val buttonColors = if (isDanger) {
        ButtonDefaults.buttonColors(containerColor = Color(0xFFE53935), contentColor = Color.White)
    } else {
        ButtonDefaults.buttonColors()
    }

    Button(
        onClick = { Toast.makeText(context, message, Toast.LENGTH_SHORT).show() },
        modifier = Modifier.fillMaxWidth(),
        colors = buttonColors
    ) {
        Text(label)
    }
}

@Preview(showBackground = true)
@Composable
fun ActionButtonPreview() {
    MyFirstAppTheme {
        Column(modifier = Modifier.padding(16.dp)) {
            ActionButton("저장", "저장했습니다.")
            ActionButton("탈퇴", "탈퇴 처리되었습니다.", isDanger = true)
        }
    }
}
```
- **해설**: 1단계 8단원의 `if` 식으로 색상을 고르고, 11단원의 기본값 매개변수로 `isDanger`를 생략 가능하게 했습니다. `ButtonDefaults.buttonColors()`는 테마 기본 색입니다.

---

## 초보자가 자주 하는 실수
1. **`onClick` 누락** → `Button`은 `onClick`이 필수입니다. 아무 동작이 없어도 `onClick = { }`을 써야 합니다.
2. **`.show()` 빼먹기** → Toast가 표시되지 않습니다.
3. **`onClick` 람다 안에서 `LocalContext.current` 호출** → 오류. Composable 함수 본문 맨 위에서 가져와 변수에 담아 두세요.
4. **버튼 안에 글자를 `Button("확인")`처럼 넣기** → 오류. 글자는 내용 람다 안의 `Text`로 넣습니다.
5. **누르면 숫자가 바뀌게 하려고 일반 `var` 사용** → 화면이 바뀌지 않습니다. 9단원 `remember`/`mutableStateOf`가 필요합니다.

---

## 강사 설명 포인트
- **"버튼 = 모양 + 동작"**을 분리해서 설명하세요. 1단계 17단원에서 만든 `fakeButton(label) { ... }`과 실제 `Button`을 나란히 보여주면 이해가 빠릅니다.
- **버튼 종류는 중요도 순서**로 외우게 하세요: `Button` > `FilledTonal` > `Elevated` > `Outlined` > `Text`.
- **Toast는 디버깅 도구로도 유용**합니다. "이 버튼이 정말 눌렸나?"를 확인할 때 씁니다. (`Log.d("TAG", "메시지")` + Logcat 창도 소개)
- **다음 단원 연결**: 사용자에게 글자를 **입력받는** 방법은? 다음 단원 **6. TextField**에서 입력창을 만들어 봅니다. 입력창을 제대로 쓰려면 "값을 기억하는" 상태가 필요해서, 9단원 `remember`를 살짝 미리 사용합니다.
