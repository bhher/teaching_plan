# 2단계. Android 기초: 6. TextField

---

## 학습 목표
1. `TextField`와 `OutlinedTextField`로 글자를 입력받을 수 있다.
2. 입력창이 동작하려면 **값을 기억하는 상태**가 필요하다는 것을 이해한다.
3. `label`, `placeholder`, `singleLine`을 사용할 수 있다.
4. 숫자 키패드, 비밀번호 입력(`●●●●`)을 설정할 수 있다.
5. `isError`, `supportingText`로 입력 오류를 표시할 수 있다.

---

## 핵심 개념

### TextField란?
- 사용자가 **글자를 입력하는 칸**입니다. 로그인, 검색, 메모 작성 등 거의 모든 앱에 있습니다.

### 왜 상태가 필요할까?
- Compose의 `TextField`는 **스스로 글자를 기억하지 않습니다.**
- "지금 입력창에 무슨 글자가 있는지"를 우리가 **변수(상태)**로 기억하고, 글자가 바뀔 때마다 그 변수를 갱신해 줘야 합니다.

### 쉬운 비유: 받아쓰기 비서
- `value` = 비서가 **화이트보드에 적어 둔 내용** (화면에 보이는 글자)
- `onValueChange` = 사용자가 키를 누를 때마다 비서에게 "**이걸로 고쳐 적어**"라고 알려 주는 것
- 비서가 화이트보드를 안 고치면(상태 갱신 안 함) 아무리 키보드를 눌러도 **글자가 안 써집니다.**

```kotlin
var text by remember { mutableStateOf("") }   // 화이트보드 (상태)

OutlinedTextField(
    value = text,                       // 화이트보드 내용 보여주기
    onValueChange = { text = it }       // 새 글자로 고쳐 적기
)
```
- `remember { mutableStateOf("") }`는 9단원에서 자세히 배웁니다. 지금은 **"입력창 값을 기억하는 상자"**라고만 알아 두세요.

### TextField 종류

| 종류 | 모양 | 특징 |
| --- | --- | --- |
| `TextField` | 배경색 채움 + 밑줄 | Material 기본형 |
| `OutlinedTextField` | 테두리 상자 | 폼 화면에서 가장 많이 씀 (수업 기본) |

### 자주 쓰는 매개변수

| 매개변수 | 예시 | 의미 |
| --- | --- | --- |
| `value` | `text` | 현재 표시할 글자 (필수) |
| `onValueChange` | `{ text = it }` | 글자가 바뀔 때 실행 (필수) |
| `label` | `{ Text("이름") }` | 입력창 위 제목 |
| `placeholder` | `{ Text("홍길동") }` | 비었을 때 보이는 안내 글자 |
| `singleLine` | `true` | 한 줄만 입력 (엔터로 줄바꿈 안 됨) |
| `keyboardOptions` | `KeyboardOptions(keyboardType = KeyboardType.Number)` | 키보드 종류 |
| `visualTransformation` | `PasswordVisualTransformation()` | 비밀번호 가리기 |
| `isError` | `true` | 빨간색 오류 표시 |
| `supportingText` | `{ Text("필수 입력") }` | 입력창 아래 안내/오류 문구 |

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
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TextField
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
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
                    SignUpForm(modifier = Modifier.padding(innerPadding))
                }
            }
        }
    }
}

@Composable
fun SignUpForm(modifier: Modifier = Modifier) {
    // 입력값을 기억하는 상태들
    var name by remember { mutableStateOf("") }
    var age by remember { mutableStateOf("") }
    var password by remember { mutableStateOf("") }
    var memo by remember { mutableStateOf("") }

    Column(modifier = modifier.padding(16.dp)) {
        // 1. 기본 TextField
        TextField(
            value = name,
            onValueChange = { name = it },
            label = { Text("이름") },
            placeholder = { Text("홍길동") },
            singleLine = true,
            modifier = Modifier.fillMaxWidth()
        )

        Spacer(modifier = Modifier.height(12.dp))

        // 2. 숫자 입력 + 오류 표시
        val isAgeError = age.isNotEmpty() && age.toIntOrNull() == null
        OutlinedTextField(
            value = age,
            onValueChange = { age = it },
            label = { Text("나이") },
            singleLine = true,
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
            isError = isAgeError,
            supportingText = {
                if (isAgeError) Text("숫자만 입력하세요.")
            },
            modifier = Modifier.fillMaxWidth()
        )

        // 3. 비밀번호 입력
        OutlinedTextField(
            value = password,
            onValueChange = { password = it },
            label = { Text("비밀번호") },
            singleLine = true,
            visualTransformation = PasswordVisualTransformation(),
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Password),
            supportingText = { Text("${password.length} / 8자 이상") },
            modifier = Modifier.fillMaxWidth()
        )

        // 4. 여러 줄 입력
        OutlinedTextField(
            value = memo,
            onValueChange = { memo = it },
            label = { Text("자기소개") },
            minLines = 3,
            modifier = Modifier.fillMaxWidth()
        )

        Spacer(modifier = Modifier.height(16.dp))

        // 5. 입력한 내용 실시간 표시
        Text("입력 확인")
        Text("이름: ${name.ifBlank { "(미입력)" }}")
        Text("나이: ${age.toIntOrNull()?.let { "${it}살" } ?: "(숫자 아님)"}")
        Text("비밀번호 길이: ${password.length}")
    }
}

@Preview(showBackground = true)
@Composable
fun SignUpFormPreview() {
    MyFirstAppTheme {
        SignUpForm()
    }
}
```

---

## 코드 한 줄씩 상세 설명

1. `var name by remember { mutableStateOf("") }`
   - 입력창 글자를 기억하는 **상태 변수**입니다. 처음에는 빈 문자열입니다.
   - `by`를 쓰기 위해 `getValue`, `setValue` import가 필요합니다. (빨간 줄이 나면 `Alt + Enter`)
2. `value = name`
   - 입력창에 `name`의 현재 값을 보여줍니다.
3. `onValueChange = { name = it }`
   - 사용자가 글자를 누를 때마다 새 전체 글자가 `it`으로 들어옵니다. 그것을 `name`에 저장하면 Compose가 화면을 **다시 그려서** 입력창에 반영합니다.
4. `label = { Text("이름") }`
   - `label`은 문자열이 아니라 **Composable 람다**입니다. 그래서 `{ Text(...) }`로 감쌉니다.
5. `singleLine = true`
   - 한 줄만 입력받습니다. 이름, 나이, 비밀번호에 사용합니다.
6. `val isAgeError = age.isNotEmpty() && age.toIntOrNull() == null`
   - 뭔가 입력했는데 숫자로 바뀌지 않으면 오류입니다. 1단계 13단원의 `toIntOrNull()`을 그대로 씁니다.
7. `keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number)`
   - 숫자 키패드가 뜹니다. 단, 키패드만 바뀔 뿐 붙여넣기로 글자가 들어올 수 있어 **검사는 따로** 해야 합니다.
8. `isError = isAgeError`
   - `true`면 테두리와 라벨이 빨간색이 됩니다.
9. `supportingText = { if (isAgeError) Text("숫자만 입력하세요.") }`
   - 오류일 때만 아래에 안내 문구를 보여줍니다.
10. `visualTransformation = PasswordVisualTransformation()`
    - 화면에는 `●●●●`로 보이지만 `password` 변수에는 실제 글자가 저장됩니다.
11. `minLines = 3`
    - 처음부터 3줄 높이로 보입니다. `singleLine`이 없으므로 엔터로 줄바꿈할 수 있습니다.
12. `name.ifBlank { "(미입력)" }`
    - 비어 있거나 공백뿐이면 `"(미입력)"`을 씁니다.
13. `age.toIntOrNull()?.let { "${it}살" } ?: "(숫자 아님)"`
    - 숫자로 바뀌면 `"20살"`, 아니면 `"(숫자 아님)"`. `?.let { }`은 "null이 아니면 람다 실행"입니다. (1단계 13·17단원 응용)

---

## 실행 결과 (예상 화면)

```text
┌──────────────────────────────┐
│ ┌ 이름 ──────────────────┐   │
│ │ 민수                   │   │  ← TextField (배경 채움)
│ └────────────────────────┘   │
│ ┌ 나이 ──────────────────┐   │
│ │ 2a                     │   │  ← 빨간 테두리
│ └────────────────────────┘   │
│   숫자만 입력하세요.          │  ← 빨간 안내
│ ┌ 비밀번호 ──────────────┐   │
│ │ ●●●●                   │   │
│ └────────────────────────┘   │
│   4 / 8자 이상               │
│ ┌ 자기소개 ──────────────┐   │
│ │                        │   │
│ │                        │   │  ← 3줄 높이
│ └────────────────────────┘   │
│ 입력 확인                     │
│ 이름: 민수                    │
│ 나이: (숫자 아님)             │
│ 비밀번호 길이: 4              │
└──────────────────────────────┘
```

---

## 따라 하기 실습 (3문제)

### 문제 1 (초급)
`"검색어"` 라벨의 `OutlinedTextField`를 만들고, 아래에 `"검색어: (입력값)"`을 실시간으로 표시하세요.

### 문제 2 (중급)
이메일 입력창을 만드세요.
- 키보드: `KeyboardType.Email`
- 입력값에 `@`가 없으면(비어 있지 않을 때) 오류 표시 + `"이메일 형식이 아닙니다."`

### 문제 3 (응용)
로그인 폼 `LoginForm`을 만드세요.
- 아이디, 비밀번호 입력창
- 비밀번호가 8자 미만이면 오류 표시
- **아이디가 비어 있지 않고 비밀번호가 8자 이상일 때만** 활성화되는 `"로그인"` 버튼 (`enabled` 사용, 5단원)

---

## 실습 정답 및 해설

> 예제 `MainActivity.kt`에 추가합니다. 문제 3은 `import androidx.compose.material3.Button`을 추가하세요.

### 문제 1 정답
```kotlin
@Composable
fun SearchBox() {
    var keyword by remember { mutableStateOf("") }
    Column(modifier = Modifier.padding(16.dp)) {
        OutlinedTextField(
            value = keyword,
            onValueChange = { keyword = it },
            label = { Text("검색어") },
            singleLine = true
        )
        Text("검색어: $keyword")
    }
}
```
- **해설**: 상태(`keyword`)가 바뀔 때마다 그 값을 쓰는 `Text`도 **자동으로 다시 그려집니다.**

### 문제 2 정답
```kotlin
@Composable
fun EmailInput() {
    var email by remember { mutableStateOf("") }
    val isError = email.isNotEmpty() && !email.contains("@")

    OutlinedTextField(
        value = email,
        onValueChange = { email = it },
        label = { Text("이메일") },
        singleLine = true,
        keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Email),
        isError = isError,
        supportingText = {
            if (isError) Text("이메일 형식이 아닙니다.")
        },
        modifier = Modifier.fillMaxWidth()
    )
}
```
- **해설**: 처음 화면이 열렸을 때(빈 값)는 오류를 보여주지 않도록 `isNotEmpty()` 조건을 함께 씁니다.

### 문제 3 정답
```kotlin
@Composable
fun LoginForm() {
    var userId by remember { mutableStateOf("") }
    var password by remember { mutableStateOf("") }
    val isPasswordError = password.isNotEmpty() && password.length < 8
    val canLogin = userId.isNotBlank() && password.length >= 8

    Column(modifier = Modifier.padding(16.dp)) {
        OutlinedTextField(
            value = userId,
            onValueChange = { userId = it },
            label = { Text("아이디") },
            singleLine = true,
            modifier = Modifier.fillMaxWidth()
        )
        OutlinedTextField(
            value = password,
            onValueChange = { password = it },
            label = { Text("비밀번호") },
            singleLine = true,
            visualTransformation = PasswordVisualTransformation(),
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Password),
            isError = isPasswordError,
            supportingText = {
                if (isPasswordError) Text("8자 이상 입력하세요.")
            },
            modifier = Modifier.fillMaxWidth()
        )
        Button(
            onClick = { },
            enabled = canLogin,
            modifier = Modifier.fillMaxWidth()
        ) {
            Text("로그인")
        }
    }
}
```
- **해설**: `canLogin`은 1단계 7단원의 **논리 연산자 `&&`**로 만든 `Boolean`입니다. 입력할 때마다 다시 계산되어 버튼이 자동으로 켜지고 꺼집니다.

---

## 초보자가 자주 하는 실수
1. **키보드를 눌러도 글자가 안 써짐**
   - `onValueChange = { }`처럼 상태를 갱신하지 않았거나, `value = ""`로 고정했기 때문입니다. `{ text = it }`이 꼭 필요합니다.
2. **`remember` 없이 `var text by mutableStateOf("")`**
   - 화면이 다시 그려질 때마다 값이 초기화됩니다. Android Studio가 경고를 보여줍니다.
3. **`by`에서 빨간 줄**
   - `import androidx.compose.runtime.getValue`, `setValue` 누락. `Alt + Enter`.
4. **`label = "이름"`처럼 문자열 전달**
   - 오류. `label = { Text("이름") }`
5. **숫자 키패드만 믿고 `toInt()` 사용**
   - 빈 값이면 앱이 종료됩니다. 항상 `toIntOrNull()`.
6. **에뮬레이터에서 한글 입력이 안 됨**
   - 에뮬레이터 키보드 설정에서 한국어를 추가하거나, PC 키보드로 영어/숫자부터 테스트하세요.

---

## 강사 설명 포인트
- **"입력창은 스스로 기억하지 않는다"**가 이 단원의 핵심입니다. 일부러 `onValueChange = { }`로 바꿔 글자가 안 써지는 모습을 보여주면 확실히 이해합니다.
- **상태 → 화면 자동 갱신**을 실시간 `Text` 표시로 보여주세요. 학생들이 가장 신기해하는 장면입니다.
- **입력 검사(`toIntOrNull`, `contains`)는 1단계 문법 그대로**라는 점을 강조하세요.
- **다음 단원 연결**: 지금까지는 모든 요소가 세로로만 쌓였습니다. 다음 단원 **7. Column, Row, Box**에서 가로 배치, 겹치기 배치를 배웁니다.
