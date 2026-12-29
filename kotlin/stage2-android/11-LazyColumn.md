# 2단계. Android 기초: 11. LazyColumn

---

## 학습 목표
1. `Column`과 `LazyColumn`의 차이(보이는 것만 그리기)를 설명할 수 있다.
2. `items(list)`로 data class 리스트를 화면 목록으로 표시할 수 있다.
3. `key`, `itemsIndexed`, `item`(머리글)을 사용할 수 있다.
4. `mutableStateListOf`로 목록에 항목을 **추가/삭제**하고 화면에 바로 반영할 수 있다.
5. 가로 목록 `LazyRow`를 만들 수 있다.

---

## 핵심 개념

### LazyColumn이란?
- **긴 목록을 효율적으로** 보여주는 세로 목록입니다.
- `Column`은 항목 1000개를 **전부 한 번에** 그리지만, `LazyColumn`은 **화면에 보이는 것만** 그리고 스크롤할 때 필요한 만큼 추가로 그립니다.
- 스크롤 기능이 **기본으로 들어 있습니다.** (`verticalScroll` 불필요)

### 쉬운 비유: 회전초밥
- `Column` = 주문한 초밥 100접시를 **한꺼번에** 식탁에 올림 → 식탁이 무너짐(느려짐)
- `LazyColumn` = 레일에 **눈앞에 보이는 접시만** 지나감. 지나간 접시는 치우고 새 접시를 올림

| 구분 | Column | LazyColumn |
| --- | --- | --- |
| 그리는 방식 | 전부 한 번에 | 보이는 것만 |
| 스크롤 | `verticalScroll` 직접 추가 | 기본 내장 |
| 적합한 개수 | 몇 개 ~ 수십 개 | 수십 개 ~ 수천 개 |
| 자식 쓰는 법 | Composable 직접 호출 | `item { }`, `items(list) { }` |

### 목록에 쓸 상태: mutableStateListOf
- 1단계 10단원의 `mutableListOf`는 바뀌어도 Compose가 모릅니다.
- `mutableStateListOf`는 `add`, `remove`, `[i] = ...`를 하면 **Compose에 알려 화면을 갱신**합니다.

```kotlin
val todos = remember { mutableStateListOf("장보기", "운동") }
todos.add("공부")        // 화면에 바로 추가됨
todos.remove("운동")     // 화면에서 바로 사라짐
```

---

## 문법 설명

### 1) 기본형
```kotlin
LazyColumn {
    item { Text("머리글") }                  // 항목 1개
    items(fruits) { fruit -> Text(fruit) }   // 리스트의 각 항목
    item { Text("바닥글") }
}
```
- `items` import: `androidx.compose.foundation.lazy.items` (빨간 줄이면 `Alt + Enter`로 **이것**을 선택)

### 2) key: 항목마다 고유한 값
```kotlin
items(students, key = { it.id }) { student -> StudentRow(student) }
```
- 추가/삭제할 때 Compose가 **어떤 항목이 바뀌었는지** 정확히 알 수 있습니다. id가 있다면 꼭 지정하세요.

### 3) 번호가 필요하면 itemsIndexed
```kotlin
itemsIndexed(fruits) { index, fruit -> Text("${index + 1}. $fruit") }
```

### 4) 간격과 여백
```kotlin
LazyColumn(
    contentPadding = PaddingValues(16.dp),
    verticalArrangement = Arrangement.spacedBy(8.dp)
) { ... }
```

### XML 방식과 비교

| XML + Java | Compose |
| --- | --- |
| `RecyclerView` + `Adapter` + `ViewHolder` + XML 항목 레이아웃 (파일 3~4개) | `LazyColumn { items(list) { ... } }` |
| `adapter.notifyItemInserted(i)` | `list.add(item)` (자동 갱신) |

> 예전 Android에서 가장 코드가 길었던 목록 화면이 Compose에서는 몇 줄로 끝납니다.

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
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import com.example.myfirstapp.ui.theme.MyFirstAppTheme

// 목록에 표시할 데이터 (1단계 16단원 data class)
data class Contact(val id: Int, val name: String, val phone: String)

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            MyFirstAppTheme {
                Scaffold(modifier = Modifier.fillMaxSize()) { innerPadding ->
                    ContactScreen(modifier = Modifier.padding(innerPadding))
                }
            }
        }
    }
}

@Composable
fun ContactScreen(modifier: Modifier = Modifier) {
    // 처음 데이터 20개
    val contacts = remember {
        mutableStateListOf<Contact>().apply {
            for (i in 1..20) {
                add(Contact(id = i, name = "친구 $i", phone = "010-0000-${1000 + i}"))
            }
        }
    }
    var newName by remember { mutableStateOf("") }
    var nextId by remember { mutableIntStateOf(21) }
    val categories = listOf("전체", "가족", "친구", "회사", "학교", "동호회")

    Column(modifier = modifier.fillMaxSize()) {
        // 1. 가로 목록 (카테고리)
        LazyRow(
            contentPadding = PaddingValues(horizontal = 16.dp, vertical = 8.dp),
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            items(categories) { category ->
                Text(
                    text = category,
                    modifier = Modifier
                        .background(Color(0xFFE3F2FD), RoundedCornerShape(50.dp))
                        .padding(horizontal = 16.dp, vertical = 8.dp)
                )
            }
        }

        // 2. 추가 입력줄
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 16.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            OutlinedTextField(
                value = newName,
                onValueChange = { newName = it },
                label = { Text("새 연락처 이름") },
                singleLine = true,
                modifier = Modifier.weight(1f)
            )
            Button(
                onClick = {
                    contacts.add(0, Contact(id = nextId, name = newName.trim(), phone = "010-1234-5678"))
                    nextId++
                    newName = ""
                },
                enabled = newName.isNotBlank(),
                modifier = Modifier.padding(start = 8.dp)
            ) {
                Text("추가")
            }
        }

        // 3. 세로 목록
        LazyColumn(
            modifier = Modifier.weight(1f),
            contentPadding = PaddingValues(16.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            item {
                Text("연락처 ${contacts.size}명", fontWeight = FontWeight.Bold)
            }
            items(contacts, key = { it.id }) { contact ->
                ContactRow(
                    contact = contact,
                    onDelete = { contacts.remove(contact) }
                )
            }
            item {
                Text("- 목록 끝 -", color = Color.Gray)
            }
        }
    }
}

// 목록의 한 줄
@Composable
fun ContactRow(contact: Contact, onDelete: () -> Unit) {
    Card(modifier = Modifier.fillMaxWidth()) {
        Row(
            modifier = Modifier.padding(12.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Box(
                modifier = Modifier
                    .size(40.dp)
                    .background(Color(0xFF9575CD), CircleShape),
                contentAlignment = Alignment.Center
            ) {
                Text(contact.name.take(1), color = Color.White)
            }
            Column(
                modifier = Modifier
                    .weight(1f)
                    .padding(horizontal = 12.dp)
            ) {
                Text(contact.name, fontWeight = FontWeight.Bold)
                Text(contact.phone, color = Color.Gray)
            }
            TextButton(onClick = onDelete) {
                Text("삭제", color = Color.Red)
            }
        }
    }
}

@Preview(showBackground = true)
@Composable
fun ContactScreenPreview() {
    MyFirstAppTheme {
        ContactScreen()
    }
}
```

---

## 코드 한 줄씩 상세 설명

1. `data class Contact(val id: Int, val name: String, val phone: String)`
   - 연락처 하나를 표현합니다. `id`는 `key`로 쓰기 위한 고유 번호입니다.
2. `remember { mutableStateListOf<Contact>().apply { ... } }`
   - 빈 상태 리스트를 만들고 `apply { }` 안에서 20개를 미리 추가합니다. `apply`는 "만든 객체에 이어서 설정하기"입니다.
3. `var nextId by remember { mutableIntStateOf(21) }`
   - 새로 추가할 연락처의 id입니다. 추가할 때마다 1씩 늘려 **중복을 막습니다.**
4. `LazyRow(contentPadding = ..., horizontalArrangement = ...)`
   - 가로로 스크롤되는 목록입니다. 카테고리가 화면보다 넓으면 옆으로 밀어서 볼 수 있습니다.
5. `items(categories) { category -> ... }`
   - 문자열 리스트의 각 항목을 칩 모양으로 그립니다.
6. `OutlinedTextField(..., modifier = Modifier.weight(1f))`
   - 입력창이 남은 폭을 모두 차지하고 버튼은 오른쪽에 붙습니다. (7단원)
7. `contacts.add(0, Contact(...))`
   - 맨 앞에 추가합니다. 상태 리스트이므로 **화면에 바로 나타납니다.**
8. `enabled = newName.isNotBlank()`
   - 이름을 입력해야 버튼이 켜집니다.
9. `LazyColumn(modifier = Modifier.weight(1f), ...)`
   - 위의 카테고리와 입력줄을 제외한 **남은 높이**를 목록이 차지합니다.
10. `item { Text("연락처 ${contacts.size}명") }`
    - 목록 맨 위에 머리글 한 줄을 넣습니다. 개수가 바뀌면 자동으로 갱신됩니다.
11. `items(contacts, key = { it.id }) { contact -> ... }`
    - 각 연락처를 `ContactRow`로 그립니다. `key` 덕분에 삭제/추가 시 엉뚱한 항목이 바뀌는 문제가 없습니다.
12. `onDelete = { contacts.remove(contact) }`
    - 삭제 이벤트를 부모에서 처리합니다. 9단원 **상태 호이스팅** 그대로입니다.
13. `Card(modifier = Modifier.fillMaxWidth())`
    - 그림자/배경이 있는 카드 모양 컨테이너입니다. 목록 항목에 많이 씁니다.
14. `contact.name.take(1)`
    - 이름의 첫 글자만 잘라 동그란 프로필에 표시합니다.

---

## 실행 결과 (예상 화면)

```text
┌──────────────────────────────┐
│ (전체)(가족)(친구)(회사)(학→   │ ← 가로 스크롤
│ ┌ 새 연락처 이름 ─────┐ (추가)│
│ │                    │       │
│ └────────────────────┘       │
│ 연락처 20명                   │
│ ┌──────────────────────────┐ │
│ │ (친) 친구 1          삭제 │ │
│ │      010-0000-1001        │ │
│ └──────────────────────────┘ │
│ ┌──────────────────────────┐ │
│ │ (친) 친구 2          삭제 │ │
│ │      010-0000-1002        │ │
│ └──────────────────────────┘ │
│            ...  ↕ 스크롤      │
└──────────────────────────────┘
```
- 이름을 입력하고 **추가**를 누르면 맨 위에 새 카드가 생기고 `연락처 21명`으로 바뀝니다.
- **삭제**를 누르면 그 카드가 사라지고 개수가 줄어듭니다.

---

## 따라 하기 실습 (3문제)

### 문제 1 (초급)
`listOf("사과", "바나나", "포도", "딸기", "수박", "참외", "복숭아", "자두", "망고", "키위")`를 `LazyColumn`으로 표시하세요. 각 항목은 16dp 여백을 가집니다.

### 문제 2 (중급)
1~50번 항목을 `itemsIndexed`로 표시하되, **짝수 번째 줄은 연한 회색 배경**으로 하세요(줄무늬 목록).

### 문제 3 (응용)
간단 장바구니를 만드세요.
- `data class CartItem(val id: Int, val name: String, val price: Int)`
- 처음 3개 상품, 각 줄에 `"삭제"` 버튼
- 목록 아래(LazyColumn 밖)에 **총 금액**을 `sumOf`로 계산해 표시 (1단계 18단원)

---

## 실습 정답 및 해설

> 예제 `MainActivity.kt`에 추가합니다. 문제 2는 `import androidx.compose.foundation.lazy.itemsIndexed`를 추가하세요.

### 문제 1 정답
```kotlin
@Composable
fun FruitLazyList() {
    val fruits = listOf("사과", "바나나", "포도", "딸기", "수박", "참외", "복숭아", "자두", "망고", "키위")
    LazyColumn {
        items(fruits) { fruit ->
            Text(text = fruit, modifier = Modifier.padding(16.dp))
        }
    }
}
```
- **해설**: 바뀌지 않는 목록은 `listOf` 그대로 써도 됩니다. 추가/삭제가 있을 때만 `mutableStateListOf`가 필요합니다.

### 문제 2 정답
```kotlin
@Composable
fun StripedList() {
    val numbers = (1..50).toList()
    LazyColumn {
        itemsIndexed(numbers) { index, number ->
            Text(
                text = "${number}번 항목",
                modifier = Modifier
                    .fillMaxWidth()
                    .background(if (index % 2 == 1) Color(0xFFEEEEEE) else Color.White)
                    .padding(16.dp)
            )
        }
    }
}
```
- **해설**: `(1..50).toList()`는 범위를 리스트로 바꿉니다. 인덱스는 0부터라서 `index % 2 == 1`이 2, 4, 6…번째 줄입니다.

### 문제 3 정답
```kotlin
data class CartItem(val id: Int, val name: String, val price: Int)

@Composable
fun CartScreen() {
    val cart = remember {
        mutableStateListOf(
            CartItem(1, "무선 마우스", 15000),
            CartItem(2, "키보드", 35000),
            CartItem(3, "마우스패드", 5000)
        )
    }

    Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
        LazyColumn(modifier = Modifier.weight(1f)) {
            items(cart, key = { it.id }) { item ->
                Row(
                    modifier = Modifier.fillMaxWidth().padding(vertical = 8.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(item.name, modifier = Modifier.weight(1f))
                    Text("${item.price}원")
                    TextButton(onClick = { cart.remove(item) }) {
                        Text("삭제")
                    }
                }
            }
        }
        Text(
            text = "총 금액: ${cart.sumOf { it.price }}원 (${cart.size}개)",
            fontWeight = FontWeight.Bold
        )
    }
}
```
- **해설**: `data class CartItem`은 파일 최상위(`MainActivity` 클래스 밖)에 둡니다. 총 금액은 상태가 아니라 **상태 리스트로부터 계산한 값**이라 삭제할 때마다 자동으로 다시 계산됩니다. (10단원 "계산값은 상태가 아니다")

---

## 초보자가 자주 하는 실수
1. **`items` import 오류** → `Type mismatch` 또는 `None of the following candidates is applicable`. `androidx.compose.foundation.lazy.items`를 import하세요.
2. **`LazyColumn` 안에서 Composable 직접 호출** → `LazyColumn { Text("A") }`는 오류. `item { Text("A") }`로 감쌉니다.
3. **`verticalScroll` Column 안에 `LazyColumn`** → `Vertically scrollable component was measured with an infinity maximum height constraints` 오류로 앱 종료. 둘 중 하나만 쓰세요.
4. **`mutableListOf` 사용 후 추가해도 화면이 안 바뀜** → `mutableStateListOf`로 바꾸세요.
5. **`key`에 중복 값** → `Key "3" was already used` 오류로 앱 종료. id는 항상 고유하게.
6. **`LazyColumn`이 다른 요소를 밀어냄** → Column 안에서 `Modifier.weight(1f)`를 줘서 남은 공간만 쓰게 합니다.

---

## 강사 설명 포인트
- **회전초밥 비유**로 "보이는 것만 그린다"를 설명하고, 항목을 1000개로 늘려도 부드럽게 스크롤되는 것을 보여주세요.
- **RecyclerView 경험자**에게는 Adapter/ViewHolder가 필요 없다는 점이 큰 감동 포인트입니다.
- **`key`의 중요성**은 3단계 할 일 목록에서 체크 상태가 엉뚱한 줄로 옮겨 가는 버그로 이어질 수 있다고 미리 경고하세요.
- **1단계 연결**: `items(list) { }`는 18단원 `forEach`, 장바구니 합계는 `sumOf`, 삭제는 `remove`입니다.
- **다음 단원 연결**: 목록의 항목을 누르면 **상세 화면**으로 넘어가고 싶습니다. 다음 단원 **12. 화면 이동**에서 Navigation으로 여러 화면을 오가는 법을 배웁니다.
