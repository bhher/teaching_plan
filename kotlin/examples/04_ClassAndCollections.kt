// 4교시: data class, 컬렉션(List, Map), 람다를 활용한 미니 성적 관리

data class Student(
    val name: String,
    val score: Int
) {
    fun getGrade(): String = when (score) {
        in 90..100 -> "A"
        in 80..89 -> "B"
        in 70..79 -> "C"
        in 60..69 -> "D"
        else -> "F"
    }
}

fun main() {
    println("=== 4교시: 클래스와 컬렉션 (미니 성적 관리) ===")

    // 1. 수정 가능한 리스트 (mutableListOf)
    val students = mutableListOf(
        Student("김민수", 92),
        Student("이서연", 78),
        Student("박지훈", 85),
        Student("최유진", 58)
    )
    students.add(Student("정하늘", 95))

    // 2. 전체 출력
    println("\n[전체 학생 목록]")
    students.forEach { s ->
        println("- ${s.name}: ${s.score}점 (${s.getGrade()})")
    }

    // 3. 80점 이상 필터링 + 점수 높은 순 정렬
    val honors = students
        .filter { it.score >= 80 }
        .sortedByDescending { it.score }

    println("\n[80점 이상 우수 학생]")
    honors.forEach { println("- ${it.name}: ${it.score}점") }

    // 4. 통계 (평균, 최고점)
    val avg = students.map { it.score }.average()
    val topStudent = students.maxByOrNull { it.score }

    println("\n[통계]")
    println("평균 점수: ${"%.1f".format(avg)}점")
    println("최고 점수: ${topStudent?.name} (${topStudent?.score}점)")

    // 5. Map 활용 (등급별 인원 수)
    val gradeCount = students.groupingBy { it.getGrade() }.eachCount()
    println("등급별 인원: $gradeCount")
}
