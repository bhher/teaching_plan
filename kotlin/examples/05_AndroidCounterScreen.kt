// 4교시: 첫 안드로이드 앱 예제 (Jetpack Compose)
// 사용법: Android Studio에서 Empty Activity(Compose) 생성 후
// MainActivity.kt의 setContent { ... } 안에 CounterAndGreetingScreen()을 호출하세요.

package com.example.myfirstapp

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                Surface(modifier = Modifier.fillMaxSize()) {
                    CounterAndGreetingScreen()
                }
            }
        }
    }
}

@Composable
fun CounterAndGreetingScreen() {
    // 1. 상태(State): 값이 바뀌면 화면이 자동으로 다시 그려집니다.
    var name by remember { mutableStateOf("") }
    var count by remember { mutableStateOf(0) }

    // 2. 세로 배치 (Column)
    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(24.dp),
        verticalArrangement = Arrangement.Center,
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Text(
            text = if (name.isBlank()) "안녕하세요, 안드로이드!" else "안녕하세요, ${name}님!",
            fontSize = 24.sp
        )

        Spacer(modifier = Modifier.height(16.dp))

        // 3. 이름 입력창
        OutlinedTextField(
            value = name,
            onValueChange = { name = it },
            label = { Text("이름을 입력하세요") },
            singleLine = true
        )

        Spacer(modifier = Modifier.height(32.dp))

        // 4. 카운터 표시
        Text(
            text = "클릭 횟수: $count",
            fontSize = 28.sp
        )

        Spacer(modifier = Modifier.height(16.dp))

        // 5. 가로 배치 (Row) + 버튼 클릭 이벤트
        Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            Button(onClick = { count++ }) {
                Text("+1 증가")
            }
            OutlinedButton(onClick = { count = 0 }) {
                Text("초기화")
            }
        }
    }
}
