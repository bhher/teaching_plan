// 1교시: 변수(val, var), 기본 타입, 문자열 템플릿

fun main() {
    // 1. val (읽기 전용 - 값 변경 불가)
    val courseName = "Kotlin 입문"
    val maxStudents: Int = 30

    // 2. var (값 변경 가능)
    var currentStudents = 25
    currentStudents += 3

    // 3. 다양한 기본 타입
    val averageScore: Double = 88.5
    val isOpen: Boolean = true
    val grade: Char = 'A'

    // 4. 문자열 템플릿 ($변수, ${표현식})
    println("=== 1교시: 변수와 타입 ===")
    println("과정명: $courseName")
    println("현재 인원: $currentStudents / $maxStudents 명")
    println("남은 자리: ${maxStudents - currentStudents} 명")
    println("평균 점수: $averageScore, 대표 등급: $grade, 개강 여부: $isOpen")

    // 5. 여러 줄 문자열 (trimIndent)
    val notice = """
        [안내]
        - 기본적으로 val을 먼저 사용하세요.
        - 값이 바뀌어야 할 때만 var을 사용합니다.
    """.trimIndent()
    println(notice)
}
