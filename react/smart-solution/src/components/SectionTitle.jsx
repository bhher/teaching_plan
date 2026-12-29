// ============================================================
// 역할: 각 구역(섹션)의 제목 - 작은 영문 라벨 + 큰 제목 + 설명
// props: label(영문 라벨), title(제목), desc(설명, 선택), center(가운데 정렬 여부)
// ============================================================
function SectionTitle({ label, title, desc, center = true }) {
  return (
    <div className={center ? 'section-head text-center' : 'section-head'}>
      <span className="section-label">{label}</span>
      <h2 className="section-title">{title}</h2>
      {desc && <p className="section-desc">{desc}</p>}
    </div>
  );
}

export default SectionTitle;
