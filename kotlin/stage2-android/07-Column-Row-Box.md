# 2단계. Android 기초: 7. Column, Row, Box

---

## 학습 목표
1. `Column`(세로), `Row`(가로), `Box`(겹치기)의 차이를 설명할 수 있다.
2. `verticalArrangement`, `horizontalArrangement`로 요소 사이 간격을 정할 수 있다.
3. `horizontalAlignment`, `verticalAlignment`, `contentAlignment`로 정렬할 수 있다.
4. `Modifier.weight()`로 남은 공간을 비율대로 나눌 수 있다.
5. 세 레이아웃을 **중첩**해서 실제 앱 같은 화면을 만들 수 있다.

---

## 핵심 개념

### 쉬운 비유: 정리 수납
- **`Column` = 책장 칸**: 물건을 **위에서 아래로** 쌓습니다.
- **`Row` = 신발장 한 줄**: 물건을 **왼쪽에서 오른쪽으로** 놓습니다.
- **`Box` = 액자**: 사진 위에 글자 스티커를 **겹쳐** 붙입니다.

```text
Column          Row                 Box
┌─────┐        ┌───┬───┬───┐       ┌───────────┐
│  A  │        │ A │ B │ C │       │  A        │
├─────┤        └───┴───┴───┘       │     B     │ ← A, B, C가 겹침
│  B  │                            │        C  │
├─────┤                            └───────────┘
│  C  │
└─────┘
```

### 배치(Arrangement)와 정렬(Alignment)
- **Arrangement(배치)** = 쌓는 **방향**으로 요소들을 어떻게 띄울지
  - Column → 세로 방향 (`verticalArrangement`)
  - Row → 가로 방향 (`horizontalArrangement`)
- **Alignment(정렬)** = 쌓는 방향과 **수직** 방향으로 어디에 붙일지
  - Column → 가로 정렬 (`horizontalAlignment`)
  - Row → 세로 정렬 (`verticalAlignment`)

| 레이아웃 | 배치 매개변수 | 정렬 매개변수 |
| --- | --- | --- |
| `Column` | `verticalArrangement` | `horizontalAlignment = Alignment.CenterHorizontally` |
| `Row` | `horizontalArrangement` | `verticalAlignment = Alignment.CenterVertically` |
| `Box` | 없음 | `contentAlignment = Alignment.Center` |

### Arrangement 종류

| 값 | 의미 |
| --- | --- |
| `Arrangement.Top` / `Start` | 앞쪽에 모으기 (기본값) |
| `Arrangement.Center` | 가운데 모으기 |
| `Arrangement.Bottom` / `End` | 뒤쪽에 모으기 |
| `Arrangement.SpaceBetween` | 양 끝에 붙이고 사이를 균등하게 |
| `Arrangement.SpaceEvenly` | 양 끝 포함 모든 간격 균등 |
| `Arrangement.spacedBy(8.dp)` | 요소 사이를 8dp씩 띄우기 (가장 많이 씀) |

---

## 문법 설명

### 1) Column
```kotlin
Column(
    verticalArrangement = Arrangement.spacedBy(8.dp),
    horizontalAlignment = Alignment.CenterHorizontally
) {
    Text("A")
    Text("B")
}
```

### 2) Row + weight
```kotlin
Row(modifier = Modifier.fillMaxWidth()) {
    Text("왼쪽", modifier = Modifier.weight(1f))   // 남은 공간 1
    Text("오른쪽", modifier = Modifier.weight(2f)) // 남은 공간 2
}
```
- `weight`는 Row/Column **안에서만** 쓸 수 있는 Modifier입니다. `1f`처럼 `Float`(1단계 5단원)로 씁니다.

### 3) Box
```kotlin
Box(contentAlignment = Alignment.Center) {
    Text("배경")
    Text("위에 겹침")
    Text("오른쪽 아래", modifier = Modifier.align(Alignment.BottomEnd))
}
```
- **나중에 쓴 것이 위에** 그려집니다.
- `Modifier.align(...)`으로 요소마다 위치를 따로 정할 수 있습니다.

### XML 방식과 비교

| XML | Compose |
| --- | --- |
| `LinearLayout (vertical)` | `Column` |
| `LinearLayout (horizontal)` | `Row` |
| `FrameLayout` | `Box` |
| `layout_weight` | `Modifier.weight()` |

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
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.material3.Button
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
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
                    LayoutExamples(modifier = Modifier.padding(innerPadding))
                }
            }
        }
    }
}

@Composable
fun LayoutExamples(modifier: Modifier = Modifier) {
    Column(
        modifier = modifier
            .fillMaxSize()
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        // 1. Column: 가운데 정렬
        Text("1. Column (가운데 정렬)", fontWeight = FontWeight.Bold)
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .background(Color(0xFFE3F2FD)),
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            Text("첫째 줄")
            Text("둘째 줄")
            Text("셋째 줄")
        }

        // 2. Row: 양 끝 배치
        Text("2. Row (SpaceBetween)", fontWeight = FontWeight.Bold)
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .background(Color(0xFFFFF3E0)),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text("왼쪽")
            Text("가운데")
            Text("오른쪽")
        }

        // 3. Row + weight: 버튼 두 개 반반
        Text("3. Row + weight", fontWeight = FontWeight.Bold)
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            OutlinedButton(onClick = { }, modifier = Modifier.weight(1f)) {
                Text("취소")
            }
            Button(onClick = { }, modifier = Modifier.weight(1f)) {
                Text("확인")
            }
        }

        // 4. Box: 겹치기
        Text("4. Box (겹치기)", fontWeight = FontWeight.Bold)
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(120.dp)
                .background(Color(0xFF90CAF9)),
            contentAlignment = Alignment.Center
        ) {
            Text("가운데 큰 글자", fontSize = 22.sp)
            Text("왼쪽 위", modifier = Modifier.align(Alignment.TopStart))
            Text("오른쪽 아래", modifier = Modifier.align(Alignment.BottomEnd))
        }

        // 5. 중첩: 프로필 한 줄
        Text("5. 중첩 (Row 안에 Box, Column)", fontWeight = FontWeight.Bold)
        Row(verticalAlignment = Alignment.CenterVertically) {
            Box(
                modifier = Modifier
                    .size(56.dp)
                    .background(Color(0xFFCE93D8)),
                contentAlignment = Alignment.Center
            ) {
                Text("민", fontSize = 24.sp, color = Color.White)
            }
            Column(modifier = Modifier.padding(start = 12.dp)) {
                Text("김민수", fontWeight = FontWeight.Bold)
                Text("Android 개발자", color = Color.Gray)
            }
        }
    }
}

@Preview(showBackground = true)
@Composable
fun LayoutExamplesPreview() {
    MyFirstAppTheme {
        LayoutExamples()
    }
}
```

---

## 코드 한 줄씩 상세 설명

1. `Column(modifier = modifier.fillMaxSize().padding(16.dp), verticalArrangement = Arrangement.spacedBy(16.dp))`
   - 화면 전체를 쓰는 바깥 Column입니다. 안의 요소 사이를 16dp씩 띄웁니다.
2. `.background(Color(0xFFE3F2FD))`
   - 영역을 눈으로 보기 위해 배경색을 칠했습니다. (8단원 Modifier)
3. `horizontalAlignment = Alignment.CenterHorizontally`
   - Column 안의 글자들을 **가로 가운데**에 놓습니다.
4. `horizontalArrangement = Arrangement.SpaceBetween`
   - Row 안의 세 글자를 양 끝과 가운데로 벌립니다.
5. `verticalAlignment = Alignment.CenterVertically`
   - Row 안 요소들의 **세로 가운데**를 맞춥니다. 크기가 다른 요소를 나란히 놓을 때 꼭 필요합니다.
6. `Modifier.weight(1f)` 두 개
   - 남은 폭을 1:1로 나눠 두 버튼이 **정확히 반씩** 차지합니다.
7. `Box(contentAlignment = Alignment.Center)`
   - 기본적으로 모든 자식을 가운데에 겹쳐 놓습니다.
8. `Modifier.align(Alignment.TopStart)`
   - 이 글자만 왼쪽 위로 보냅니다. `align`은 **Box 안에서** 쓰는 Modifier입니다.
9. `Row { Box { ... } Column { ... } }`
   - Row(가로) 안에 동그란 프로필 자리(Box)와 이름/직업(Column)을 놓았습니다. 실제 앱 화면은 대부분 이런 **중첩 구조**입니다.
10. `Modifier.padding(start = 12.dp)`
    - 왼쪽에만 12dp 여백. `top`, `end`, `bottom`, `horizontal`, `vertical`도 있습니다.

---

## 실행 결과 (예상 화면)

```text
┌──────────────────────────────┐
│ 1. Column (가운데 정렬)       │
│ ┌──────────────────────────┐ │
│ │         첫째 줄           │ │ (하늘색)
│ │         둘째 줄           │ │
│ │         셋째 줄           │ │
│ └──────────────────────────┘ │
│ 2. Row (SpaceBetween)         │
│ │왼쪽       가운데     오른쪽│ │ (주황색)
│ 3. Row + weight               │
│ [   취소    ] (   확인    )   │
│ 4. Box (겹치기)               │
│ ┌──────────────────────────┐ │
│ │왼쪽 위                    │ │
│ │       가운데 큰 글자      │ │ (파란색)
│ │                오른쪽 아래│ │
│ └──────────────────────────┘ │
│ 5. 중첩                       │
│ ┌──┐ 김민수                  │
│ │민│ Android 개발자           │
│ └──┘                         │
└──────────────────────────────┘
```

---

## 따라 하기 실습 (3문제)

### 문제 1 (초급)
화면 **정중앙**에 `"Welcome!"` 글자를 놓으세요. (Column의 배치와 정렬을 모두 Center로)

### 문제 2 (중급)
계산기 키패드 한 줄을 만드세요. `7`, `8`, `9`, `÷` 버튼 4개가 가로로 **똑같은 폭**을 갖고, 사이 간격은 8dp입니다.

### 문제 3 (응용)
상품 카드 한 줄 `ProductRow(name: String, price: Int)`를 만드세요.
- 왼쪽: 회색 정사각형(64dp) Box 안에 `"IMG"`
- 가운데: 상품명(굵게)과 가격을 세로로, **남은 공간을 모두 차지** (`weight`)
- 오른쪽: `"담기"` 버튼

---

## 실습 정답 및 해설

> 예제 `MainActivity.kt`에 추가합니다. 필요한 import는 예제에 모두 있습니다.

### 문제 1 정답
```kotlin
@Composable
fun CenterWelcome(modifier: Modifier = Modifier) {
    Column(
        modifier = modifier.fillMaxSize(),
        verticalArrangement = Arrangement.Center,
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Text("Welcome!", fontSize = 32.sp)
    }
}
```
- **해설**: `fillMaxSize()`로 화면 전체를 차지해야 가운데로 보낼 공간이 생깁니다. `Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center)`로도 같은 결과를 얻습니다.

### 문제 2 정답
```kotlin
@Composable
fun KeypadRow() {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .padding(8.dp),
        horizontalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        listOf("7", "8", "9", "÷").forEach { key ->
            Button(onClick = { }, modifier = Modifier.weight(1f)) {
                Text(key, fontSize = 20.sp)
            }
        }
    }
}
```
- **해설**: 모든 버튼에 `weight(1f)`를 주면 폭이 똑같아집니다. `forEach`로 버튼을 반복 생성했습니다. (1단계 18단원)

### 문제 3 정답
```kotlin
@Composable
fun ProductRow(name: String, price: Int) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .padding(8.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Box(
            modifier = Modifier
                .size(64.dp)
                .background(Color.LightGray),
            contentAlignment = Alignment.Center
        ) {
            Text("IMG")
        }
        Column(
            modifier = Modifier
                .weight(1f)
                .padding(horizontal = 12.dp)
        ) {
            Text(name, fontWeight = FontWeight.Bold)
            Text("${price}원")
        }
        Button(onClick = { }) {
            Text("담기")
        }
    }
}

@Preview(showBackground = true)
@Composable
fun ProductRowPreview() {
    MyFirstAppTheme {
        ProductRow(name = "무선 키보드", price = 35000)
    }
}
```
- **해설**: 가운데 Column에 `weight(1f)`를 주면 이미지와 버튼이 자기 크기만큼 차지한 뒤 **남은 공간을 전부** 가져갑니다. 그래서 버튼이 항상 오른쪽 끝에 붙습니다. 쇼핑 앱 목록의 기본 구조입니다.

---

## 초보자가 자주 하는 실수
1. **Column 안에서 `horizontalArrangement` 사용** → 해당 매개변수가 없어 오류. Column은 `verticalArrangement` + `horizontalAlignment`.
2. **`Alignment.Center`를 Column에 사용** → Column의 `horizontalAlignment`는 `Alignment.CenterHorizontally`처럼 **방향이 붙은 값**만 받습니다.
3. **가운데 정렬이 안 됨** → 부모의 크기가 내용만큼이라 공간이 없음. `fillMaxWidth()`/`fillMaxSize()` 추가.
4. **`weight`를 Row/Column 밖에서 사용** → 오류. `weight`는 Row/Column의 **직접 자식**에만 씁니다.
5. **`Modifier.align`을 Column 안에서 Box용 값으로 사용** → Column 안의 `align`은 `Alignment.End` 같은 가로 값만 받습니다.

---

## 강사 설명 포인트
- **배경색을 칠해서** 각 영역이 얼마나 차지하는지 보여주세요. 레이아웃 디버깅의 기본 기술입니다.
- **"배치는 쌓는 방향, 정렬은 수직 방향"** 한 문장을 칠판에 크게 쓰세요. 학생들이 가장 헷갈리는 부분입니다.
- **`weight`는 실전에서 매우 자주** 씁니다. 버튼 반반 나누기, "남은 공간 모두 차지"를 반복 연습시키세요.
- **다음 단원 연결**: 오늘 `padding`, `background`, `size`, `fillMaxWidth`, `weight`, `align`처럼 `Modifier.`으로 시작하는 것을 많이 썼습니다. 다음 단원 **8. Modifier**에서 이 꾸미기 도구들을 체계적으로 정리합니다.
