// 2교시: 조건문(if, when)과 반복문(for, while)

fun main() {
    println("=== 2교시: 조건문과 반복문 ===")

    // 1. if 표현식 (값을 바로 반환)
    val score = 85
    val passStatus = if (score >= 60) "합격" else "불합격"
    println("점수: $score -> $passStatus")

    // 2. when 표현식 (Java의 switch보다 강력)
    val grade = when (score) {
        in 90..100 -> "A"
        in 80..89 -> "B"
        in 70..79 -> "C"
        in 60..69 -> "D"
        else -> "F"
    }
    println("학점: $grade")

    // 3. for문과 범위 (.., until, downTo, step)
    print("1..5: ")
    for (i in 1..5) {
        print("$i ")
    }
    println()

    print("1 until 5 (5 제외): ")
    for (i in 1 until 5) {
        print("$i ")
    }
    println()

    print("10 downTo 2 step 2: ")
    for (i in 10 downTo 2 step 2) {
        print("$i ")
    }
    println()

    // 4. 구구단 3단 출력
    println("\n--- 구구단 3단 ---")
    for (i in 1..9) {
        println("3 x $i = ${3 * i}")
    }

    // 5. while문
    var count = 3
    print("\n카운트다운: ")
    while (count > 0) {
        print("$count ")
        count--
    }
    println("출발!")
}
