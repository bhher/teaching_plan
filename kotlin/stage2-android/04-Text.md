# 2단계. Android 기초: 4. Text

---

## 학습 목표
1. `Text`로 화면에 글자를 표시할 수 있다.
2. `fontSize`, `fontWeight`, `color`, `textAlign` 등으로 글자를 꾸밀 수 있다.
3. `sp`와 `dp`의 차이를 설명할 수 있다.
4. `MaterialTheme.typography`로 테마에 맞는 글자 스타일을 쓸 수 있다.
5. `maxLines`, `overflow`로 긴 글자를 말줄임(…) 처리할 수 있다.

---

## 핵심 개념

### Text란?
- 화면에 **글자를 표시하는 가장 기본적인 Composable**입니다.
- 1단계의 `println()`이 콘솔에 출력했다면, Android에서는 `Text()`가 화면에 출력합니다.

### 쉬운 비유: 워드프로세서
- `text` = 입력한 내용
- `fontSize` = 글자 크기 버튼
- `fontWeight` = **굵게(B)** 버튼
- `color` = 글자 색 버튼
- `textAlign` = 왼쪽/가운데/오른쪽 정렬 버튼

### sp와 dp

| 단위 | 용도 | 특징 |
| --- | --- | --- |
| `sp` | **글자 크기** | 사용자가 휴대폰 설정에서 글자 크기를 키우면 함께 커짐 |
| `dp` | 여백, 크기 등 **나머지 전부** | 화면 밀도와 상관없이 비슷한 실제 크기 |

> 글자에 `dp`를 쓰면 시력이 약한 사용자가 글자를 키워도 커지지 않습니다. **글자는 반드시 `sp`**.

### 자주 쓰는 매개변수

| 매개변수 | 예시 | 의미 |
| --- | --- | --- |
| `text` | `"안녕"` | 표시할 글자 (필수) |
| `fontSize` | `24.sp` | 글자 크기 |
| `fontWeight` | `FontWeight.Bold` | 굵기 |
| `color` | `Color.Blue` | 색상 |
| `textAlign` | `TextAlign.Center` | 정렬 (폭이 넓을 때 의미 있음) |
| `fontStyle` | `FontStyle.Italic` | 기울임 |
| `textDecoration` | `TextDecoration.Underline` | 밑줄/취소선 |
| `maxLines` | `1` | 최대 줄 수 |
| `overflow` | `TextOverflow.Ellipsis` | 넘치면 `…` 표시 |
| `style` | `MaterialTheme.typography.titleLarge` | 테마의 미리 정해진 스타일 |

---

## 문법 설명

```kotlin
Text(
    text = "Kotlin Android",
    fontSize = 24.sp,
    fontWeight = FontWeight.Bold,
    color = Color(0xFF1E88E5)
)
```
- 1단계 11단원의 **기본값 매개변수 + 이름 붙은 인자**입니다. `Text`의 매개변수는 20개 가까이 되지만 `text` 외에는 모두 기본값이 있어 필요한 것만 씁니다.
- `Color(0xFF1E88E5)`: `0xFF` + 6자리 색상 코드(`1E88E5`). 앞의 `FF`는 불투명도입니다.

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
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextDecoration
import androidx.compose.ui.text.style.TextOverflow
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
                    TextExamples(modifier = Modifier.padding(innerPadding))
                }
            }
        }
    }
}

@Composable
fun TextExamples(modifier: Modifier = Modifier) {
    Column(modifier = modifier.padding(16.dp)) {
        // 1. 기본
        Text(text = "기본 글자")

        // 2. 크기와 굵기
        Text(
            text = "크고 굵은 제목",
            fontSize = 28.sp,
            fontWeight = FontWeight.Bold
        )

        // 3. 색상
        Text(text = "빨간색 글자", color = Color.Red)
        Text(text = "직접 지정한 파란색", color = Color(0xFF1E88E5))

        // 4. 기울임, 밑줄, 취소선
        Text(text = "기울임 글자", fontStyle = FontStyle.Italic)
        Text(text = "밑줄 글자", textDecoration = TextDecoration.Underline)
        Text(text = "취소선 9,900원", textDecoration = TextDecoration.LineThrough)

        // 5. 가운데 정렬 (폭이 화면 전체일 때 의미 있음)
        Text(
            text = "가운데 정렬",
            modifier = Modifier.fillMaxWidth(),
            textAlign = TextAlign.Center
        )

        // 6. 말줄임
        Text(
            text = "이 문장은 아주 길어서 한 줄에 다 들어가지 않기 때문에 끝부분이 말줄임표로 표시됩니다.",
            maxLines = 1,
            overflow = TextOverflow.Ellipsis
        )

        // 7. 테마 스타일
        Text(text = "테마 headlineSmall", style = MaterialTheme.typography.headlineSmall)
        Text(text = "테마 bodySmall", style = MaterialTheme.typography.bodySmall)
        Text(
            text = "테마 기본 색상(primary)",
            color = MaterialTheme.colorScheme.primary
        )

        // 8. 변수와 문자열 템플릿
        val userName = "민수"
        val point = 1200
        Text(text = "${userName}님의 포인트: ${point}P", fontSize = 18.sp)
    }
}

@Preview(showBackground = true)
@Composable
fun TextExamplesPreview() {
    MyFirstAppTheme {
        TextExamples()
    }
}
```

---

## 코드 한 줄씩 상세 설명

1. `Column(modifier = modifier.padding(16.dp))`
   - 글자들을 세로로 쌓고, 바깥에 16dp 여백을 줍니다. 여백은 `dp`입니다.
2. `Text(text = "기본 글자")`
   - 테마의 기본 크기와 색으로 표시됩니다.
3. `fontSize = 28.sp`
   - 숫자 뒤에 `.sp`를 붙입니다. `import androidx.compose.ui.unit.sp`가 필요합니다.
4. `fontWeight = FontWeight.Bold`
   - 굵게. `FontWeight.Light`, `Medium`, `SemiBold`, `ExtraBold` 등도 있습니다.
5. `color = Color.Red`
   - 미리 정의된 색상입니다. `Color.Blue`, `Color.Gray`, `Color.Black`, `Color.White` 등.
6. `Color(0xFF1E88E5)`
   - 원하는 색을 16진수 코드로 직접 지정합니다.
7. `fontStyle = FontStyle.Italic`
   - 기울임. 한글 글꼴은 기울임이 약하게 보일 수 있습니다.
8. `textDecoration = TextDecoration.LineThrough`
   - 취소선. 쇼핑 앱의 할인 전 가격에 자주 씁니다.
9. `modifier = Modifier.fillMaxWidth()` + `textAlign = TextAlign.Center`
   - `Text`의 폭을 화면 전체로 넓혀야 가운데 정렬이 보입니다. 폭이 글자 크기만큼이면 정렬할 공간이 없습니다.
10. `maxLines = 1`, `overflow = TextOverflow.Ellipsis`
    - 한 줄만 보여주고 넘치는 부분은 `…`로 표시합니다. 목록의 제목, 메모 미리보기에 씁니다.
11. `style = MaterialTheme.typography.headlineSmall`
    - 테마에 정해진 크기/굵기 세트를 사용합니다. 앱 전체의 글자 스타일이 통일됩니다.
12. `color = MaterialTheme.colorScheme.primary`
    - 테마의 대표 색을 씁니다. 다크 모드에서도 자동으로 알맞게 바뀝니다.
13. `Text(text = "${userName}님의 포인트: ${point}P")`
    - 1단계 6단원 **문자열 템플릿** 그대로입니다.

---

## 실행 결과 (예상 화면)

```text
┌──────────────────────────────┐
│  기본 글자                    │
│  크고 굵은 제목  (크고 굵게)   │
│  빨간색 글자     (빨강)        │
│  직접 지정한 파란색 (파랑)     │
│  기울임 글자     (기울어짐)    │
│  밑줄 글자       (밑줄)        │
│  취소선 9,900원  (가운데 줄)   │
│          가운데 정렬           │
│  이 문장은 아주 길어서 한 줄…  │
│  테마 headlineSmall (큼)       │
│  테마 bodySmall (작음)         │
│  테마 기본 색상(primary) (보라)│
│  민수님의 포인트: 1200P        │
└──────────────────────────────┘
```

---

## 따라 하기 실습 (3문제)

### 문제 1 (초급)
`"오늘의 할 일"`을 글자 크기 32sp, 굵게, 초록색(`Color(0xFF2E7D32)`)으로 표시하세요.

### 문제 2 (중급)
상품 가격 표시 Composable `PriceTag(originalPrice: Int, salePrice: Int)`를 만드세요.
- 원래 가격: 회색, 취소선
- 할인 가격: 빨간색, 22sp, 굵게
- 예: `PriceTag(10000, 7900)`

### 문제 3 (응용)
`MemoPreview(title: String, content: String)`을 만드세요.
- 제목: `titleMedium` 스타일, 굵게, 1줄 말줄임
- 내용: `bodyMedium` 스타일, 회색, **최대 2줄** 말줄임
- 메모장 앱 목록 화면에 그대로 쓸 수 있는 부품입니다.

---

## 실습 정답 및 해설

> 예제 `MainActivity.kt`에 추가합니다. 필요한 import는 예제에 모두 있습니다.

### 문제 1 정답
```kotlin
@Composable
fun TodayTitle() {
    Text(
        text = "오늘의 할 일",
        fontSize = 32.sp,
        fontWeight = FontWeight.Bold,
        color = Color(0xFF2E7D32)
    )
}
```

### 문제 2 정답
```kotlin
@Composable
fun PriceTag(originalPrice: Int, salePrice: Int) {
    Column {
        Text(
            text = "${originalPrice}원",
            color = Color.Gray,
            textDecoration = TextDecoration.LineThrough
        )
        Text(
            text = "${salePrice}원",
            color = Color.Red,
            fontSize = 22.sp,
            fontWeight = FontWeight.Bold
        )
    }
}

@Preview(showBackground = true)
@Composable
fun PriceTagPreview() {
    MyFirstAppTheme {
        PriceTag(originalPrice = 10000, salePrice = 7900)
    }
}
```
- **해설**: 두 줄을 세로로 놓기 위해 `Column`으로 감쌌습니다. 매개변수로 가격을 받으니 어떤 상품에도 재사용할 수 있습니다.

### 문제 3 정답
```kotlin
@Composable
fun MemoPreview(title: String, content: String) {
    Column(modifier = Modifier.padding(8.dp)) {
        Text(
            text = title,
            style = MaterialTheme.typography.titleMedium,
            fontWeight = FontWeight.Bold,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis
        )
        Text(
            text = content,
            style = MaterialTheme.typography.bodyMedium,
            color = Color.Gray,
            maxLines = 2,
            overflow = TextOverflow.Ellipsis
        )
    }
}

@Preview(showBackground = true)
@Composable
fun MemoPreviewPreview() {
    MyFirstAppTheme {
        MemoPreview(
            title = "수업 준비 메모",
            content = "Compose Text 단원 예제 확인하기. sp와 dp 차이 설명하기. 말줄임 예제 보여주기. 실습 문제 3개 준비하기."
        )
    }
}
```
- **해설**: `style`로 기본 스타일을 정하고, `fontWeight` 같은 개별 매개변수로 덮어쓸 수 있습니다.

---

## 초보자가 자주 하는 실수
1. **`24.sp`에서 빨간 줄** → `import androidx.compose.ui.unit.sp` 누락. `Alt + Enter`.
2. **글자 크기에 `dp` 사용** → 동작은 하지만 접근성 문제. 글자는 `sp`.
3. **`textAlign = TextAlign.Center`가 안 먹음** → `Text`의 폭이 좁기 때문. `Modifier.fillMaxWidth()` 추가.
4. **`Color` import 착각** → `androidx.compose.ui.graphics.Color`를 써야 합니다. `android.graphics.Color`는 다른 것입니다.
5. **`Color(0x1E88E5)`처럼 FF 누락** → 투명도가 0이 되어 **글자가 안 보입니다.** `0xFF`로 시작하세요.

---

## 강사 설명 포인트
- **워드프로세서 비유**로 매개변수를 하나씩 켜고 끄며 Preview로 바로 보여주세요.
- **sp vs dp**는 에뮬레이터 `설정 > 디스플레이 > 글꼴 크기`를 키워서 직접 비교하면 확실합니다.
- **테마 스타일(`MaterialTheme.typography`) 사용을 권장**하세요. 직접 `fontSize`를 쓰는 것보다 앱이 통일감 있어 보입니다.
- **다음 단원 연결**: 글자만으로는 사용자가 앱과 상호작용할 수 없습니다. 다음 단원 **5. Button**에서 누를 수 있는 버튼을 만듭니다.
