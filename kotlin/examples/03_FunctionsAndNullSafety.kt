// 3교시: 함수(기본값, 이름 붙은 인자)와 Null 안전성

// 기본값 매개변수(Default Parameter)
fun greet(name: String, message: String = "안녕하세요") {
    println("$message, ${name}님!")
}

// 단일 표현식 함수 (한 줄로 작성)
fun add(a: Int, b: Int): Int = a + b
fun square(x: Int) = x * x

// Null 안전성 처리 함수
fun getNicknameLength(nickname: String?): Int {
    // ?. (안전 호출) + ?: (엘비스 연산자: null이면 기본값 반환)
    return nickname?.length ?: 0
}

fun main() {
    println("=== 3교시: 함수와 Null 안전성 ===")

    // 1. 함수 호출
    greet("민수")
    greet("지영", "반갑습니다")
    greet(message = "환영합니다", name = "철수") // 이름 붙은 인자

    println("add(3, 5) = ${add(3, 5)}")
    println("square(6) = ${square(6)}")

    // 2. Null 안전성
    val requiredName: String = "홍길동"
    // requiredName = null // 컴파일 에러! (null 불가 타입)

    var optionalNickname: String? = "길동이"
    println("별명: $optionalNickname, 길이: ${getNicknameLength(optionalNickname)}")

    optionalNickname = null
    println("별명: ${optionalNickname ?: "없음"}, 길이: ${getNicknameLength(optionalNickname)}")

    // 3. let으로 null이 아닐 때만 실행
    val email: String? = "student@example.com"
    email?.let {
        println("이메일 발송 대상: $it")
    }
}
