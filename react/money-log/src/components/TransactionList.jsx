import TransactionItem from './TransactionItem';

/**
 * TransactionList — 거래 배열을 테이블로 출력
 *
 * props:
 * - transactions: 보여줄 거래 배열 (부모가 이미 정렬·필터한 결과)
 * - onEdit, onDelete: 행 버튼 → 부모로 전달
 *
 * map 동작:
 *   [tx1, tx2] → [<TransactionItem .../>, <TransactionItem .../>]
 */
function TransactionList({ transactions, onEdit, onDelete }) {
  const hasData = transactions.length > 0;

  return (
    <section id="transactions" className="section transaction-list">
      <div className="section-header">
        <div>
          <h2 className="section-title">거래 내역</h2>
          <p className="section-desc">
            총 {transactions.length}건 · 최신 날짜순
          </p>
        </div>
      </div>

      {!hasData ? (
        <div className="empty-state">
          <strong>등록된 거래가 없습니다</strong>
          <p>「+ 거래 등록」으로 첫 거래를 추가해 보세요.</p>
        </div>
      ) : (
        <div className="table-wrap">
          <table className="tx-table">
            <thead>
              <tr>
                <th>날짜</th>
                <th>유형</th>
                <th>카테고리</th>
                <th>제목</th>
                <th>금액</th>
                <th>메모</th>
                <th>관리</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx) => (
                <TransactionItem
                  key={tx.id}
                  transaction={tx}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default TransactionList;
