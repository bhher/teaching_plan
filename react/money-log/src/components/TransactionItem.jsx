import { formatWon } from '../utils/format';

/**
 * TransactionItem — 테이블 한 행
 *
 * props:
 * - transaction: 거래 객체 1개
 * - onEdit(id), onDelete(id): 부모에게 "이 id를 수정/삭제해 주세요" 요청
 *
 * 중요: 자식은 배열을 직접 수정하지 않습니다.
 *       버튼만 누르고, 실제 변경은 부모가 합니다. (단방향 데이터 흐름)
 */
function TransactionItem({ transaction, onEdit, onDelete }) {
  const { id, date, type, category, title, amount, memo } = transaction;
  const isIncome = type === 'income';

  return (
    <tr>
      <td>{date}</td>
      <td>
        <span className={`badge ${isIncome ? 'badge-income' : 'badge-expense'}`}>
          {isIncome ? '수입' : '지출'}
        </span>
      </td>
      <td>{category}</td>
      <td>{title}</td>
      <td className={`amount ${isIncome ? 'income' : 'expense'}`}>
        {isIncome ? '+' : '-'}
        {formatWon(amount)}
      </td>
      <td className="memo-cell" title={memo || ''}>
        {memo || '-'}
      </td>
      <td>
        <div className="actions">
          <button
            type="button"
            className="btn-edit"
            onClick={() => onEdit(id)}
          >
            수정
          </button>
          <button
            type="button"
            className="btn-danger"
            onClick={() => onDelete(id)}
          >
            삭제
          </button>
        </div>
      </td>
    </tr>
  );
}

export default TransactionItem;
