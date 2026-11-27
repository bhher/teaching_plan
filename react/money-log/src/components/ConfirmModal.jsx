/**
 * ConfirmModal — 삭제 확인
 *
 * props:
 * - isOpen, message, onConfirm, onCancel
 */
function ConfirmModal({
  isOpen = false,
  message = '이 거래를 삭제할까요?',
  onConfirm,
  onCancel,
}) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onCancel}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="modal-title">삭제 확인</h2>
        <p className="section-desc">{message}</p>
        <div className="modal-actions">
          <button type="button" className="btn-ghost" onClick={onCancel}>
            취소
          </button>
          <button type="button" className="btn-danger" onClick={onConfirm}>
            삭제
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
