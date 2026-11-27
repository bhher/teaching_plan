// ============================================================
// 역할: 음식 카드 여러 개를 격자(grid)로 보여 주고,
//       로딩 중 / 오류 / 결과 없음 상태의 안내 문구도 함께 처리합니다.
// props
//   - meals       : 음식 배열
//   - loading     : 불러오는 중이면 true
//   - error       : 오류 메시지 문자열 (없으면 빈 문자열)
//   - emptyMessage: 음식이 하나도 없을 때 보여줄 문구
//   - onSelect    : 카드를 눌렀을 때 호출할 함수
//   - onRemove    : (선택) 삭제 버튼을 눌렀을 때 호출할 함수
// ============================================================
import RecipeCard from './RecipeCard';

function RecipeList({ meals, loading, error, emptyMessage, onSelect, onRemove }) {
  // 1) 로딩 중
  if (loading) {
    return (
      <div className="status text-center py-5">
        <div className="spinner-border text-warning mb-2" role="status" />
        <p className="mb-0">불러오는 중입니다...</p>
      </div>
    );
  }

  // 2) 오류 발생
  if (error) {
    return <div className="alert alert-danger text-center my-4">{error}</div>;
  }

  // 3) 결과 없음
  if (meals.length === 0) {
    return <p className="status text-center py-5">{emptyMessage}</p>;
  }

  // 4) 정상: 배열을 map 으로 돌며 카드 하나씩 출력 (key 는 고유값 idMeal 사용)
  //    row-cols-* 는 Bootstrap 클래스: 화면 너비에 따라 한 줄 카드 수가 바뀜
  return (
    <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 row-cols-xl-4 g-4">
      {meals.map((meal) => (
        <div className="col" key={meal.idMeal}>
          <RecipeCard meal={meal} onSelect={onSelect} onRemove={onRemove} />
        </div>
      ))}
    </div>
  );
}

export default RecipeList;
