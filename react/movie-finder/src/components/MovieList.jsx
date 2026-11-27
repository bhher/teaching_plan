// ============================================================
// 역할: 영화 카드 여러 개를 격자(grid)로 보여 주고,
//       로딩 중 / 오류 / 결과 없음 상태의 안내 문구도 함께 처리합니다.
// props
//   - movies      : 영화 배열
//   - loading     : 불러오는 중이면 true
//   - error       : 오류 메시지 문자열 (없으면 빈 문자열)
//   - emptyMessage: 영화가 하나도 없을 때 보여줄 문구
//   - onSelect    : 카드를 눌렀을 때 호출할 함수
// ============================================================
import MovieCard from './MovieCard';

function MovieList({ movies, loading, error, emptyMessage, onSelect }) {
  // 1) 로딩 중
  if (loading) {
    return <p className="status">영화 정보를 불러오는 중입니다...</p>;
  }

  // 2) 오류 발생
  if (error) {
    return <p className="status error">{error}</p>;
  }

  // 3) 결과 없음
  if (movies.length === 0) {
    return <p className="status">{emptyMessage}</p>;
  }

  // 4) 정상: 배열을 map 으로 돌며 카드 하나씩 출력 (key 는 고유값 id 사용)
  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} onClick={onSelect} />
      ))}
    </div>
  );
}

export default MovieList;
