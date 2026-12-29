// ============================================================
// 역할: 카드와 상세 영역의 "대표 이미지"
//  - image 값(사진 주소)이 있으면 사진을 보여 줍니다.
//  - 없으면 그라데이션 배경 + 큰 아이콘으로 만든 이미지를 보여 줍니다. (인터넷 없이도 표시)
// props
//   - icon : Bootstrap Icons 이름 (예: 'cpu' → <i class="bi bi-cpu">)
//   - tone : 색상 번호 (0~5). 같은 번호면 같은 색
//   - image: (선택) 사진 주소
//   - alt  : 이미지 설명 (접근성)
//   - className : 크기/비율 등을 바꾸고 싶을 때 추가하는 클래스
// ============================================================
const TONE_COUNT = 6;

function CoverImage({ icon, tone = 0, image, alt = '', className = '' }) {
  if (image) {
    return <img src={image} alt={alt} className={`cover-img ${className}`} loading="lazy" />;
  }

  return (
    <div className={`cover-img cover-art tone-${tone % TONE_COUNT} ${className}`} role="img" aria-label={alt}>
      <i className={`bi bi-${icon}`} />
    </div>
  );
}

export default CoverImage;
