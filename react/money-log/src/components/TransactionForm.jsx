import { useState, useEffect } from 'react';
import { getCategoriesByType } from '../utils/categories';
import { todayString } from '../utils/format';

/**
 * TransactionForm — 수입/지출 등록·수정 모달
 *
 * 학습 포인트:
 * - useState: 입력값을 기억
 * - useEffect: 모달이 열릴 때마다 폼을 초기화(또는 수정 데이터로 채움)
 * - 필수값 검증 후 부모의 onSubmit 호출
 *
 * props:
 * - isOpen, onClose, onSubmit(formData)
 * - initialData: 수정 시 기존 거래 / 등록 시 null
 * - favoriteCategories: 빠른 선택용 카테고리 이름 배열
 */

function createEmptyForm() {
  return {
    type: 'expense',
    date: todayString(),
    category: '식비',
    title: '',
    amount: '',
    memo: '',
  };
}

function TransactionForm({
  isOpen = false,
  onClose,
  onSubmit,
  initialData = null,
  favoriteCategories = [],
}) {
  const [form, setForm] = useState(createEmptyForm);
  const [errors, setErrors] = useState({});

  // 모달이 열리거나 initialData가 바뀔 때 폼 내용 맞추기
  useEffect(() => {
    if (!isOpen) return;

    if (initialData) {
      // 수정 모드: 기존 값으로 채움
      setForm({
        type: initialData.type,
        date: initialData.date,
        category: initialData.category,
        title: initialData.title,
        amount: String(initialData.amount),
        memo: initialData.memo || '',
      });
    } else {
      // 등록 모드: 빈 폼
      setForm(createEmptyForm());
    }
    setErrors({});
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const isEdit = initialData != null;
  const categories = getCategoriesByType(form.type);

  // 유형에 맞는 즐겨찾기만 보여 줌
  const favorites = favoriteCategories.filter((name) =>
    categories.includes(name)
  );

  function handleChange(field, value) {
    setForm((prev) => {
      const next = { ...prev, [field]: value };

      // 유형을 바꾸면 카테고리도 그 유형의 첫 항목으로 맞춤
      if (field === 'type') {
        const list = getCategoriesByType(value);
        next.category = list[0];
      }

      return next;
    });

    // 해당 필드 에러 메시지 지우기
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  /** 금액: 숫자만 남기기 (콤마·문자 제거) */
  function handleAmountChange(e) {
    const onlyDigits = e.target.value.replace(/[^0-9]/g, '');
    handleChange('amount', onlyDigits);
  }

  function validate() {
    const nextErrors = {};

    if (!form.date) nextErrors.date = '날짜를 선택해 주세요.';
    if (!form.category) nextErrors.category = '카테고리를 선택해 주세요.';
    if (!form.title.trim()) nextErrors.title = '거래 제목을 입력해 주세요.';

    if (!form.amount) {
      nextErrors.amount = '금액을 입력해 주세요.';
    } else if (Number(form.amount) <= 0) {
      nextErrors.amount = '금액은 1원 이상이어야 합니다.';
    }

    setErrors(nextErrors);
    // 에러 객체의 키가 0개면 통과
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault(); // form 기본 제출(새로고침) 막기
    if (!validate()) return;

    onSubmit({
      type: form.type,
      date: form.date,
      category: form.category,
      title: form.title,
      amount: Number(form.amount),
      memo: form.memo,
    });
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="tx-form-title"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="tx-form-title" className="modal-title">
          {isEdit ? '거래 수정' : '거래 등록'}
        </h2>

        <form className="form-grid" onSubmit={handleSubmit}>
          {/* 수입 / 지출 토글 */}
          <div className="form-field">
            <label>거래 유형</label>
            <div className="type-toggle">
              <button
                type="button"
                className={`is-income ${form.type === 'income' ? 'is-active' : ''}`}
                onClick={() => handleChange('type', 'income')}
              >
                수입
              </button>
              <button
                type="button"
                className={`is-expense ${form.type === 'expense' ? 'is-active' : ''}`}
                onClick={() => handleChange('type', 'expense')}
              >
                지출
              </button>
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="tx-date">거래 날짜</label>
            <input
              id="tx-date"
              type="date"
              value={form.date}
              onChange={(e) => handleChange('date', e.target.value)}
            />
            {errors.date && <p className="field-error">{errors.date}</p>}
          </div>

          <div className="form-field">
            <label htmlFor="tx-category">카테고리</label>
            <select
              id="tx-category"
              value={form.category}
              onChange={(e) => handleChange('category', e.target.value)}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="field-error">{errors.category}</p>
            )}
          </div>

          {/* 즐겨찾기: 클릭하면 카테고리 select가 바로 바뀜 */}
          {favorites.length > 0 && (
            <div className="favorite-row">
              <span className="favorite-label">자주 씀</span>
              <div className="favorite-chips">
                {favorites.map((name) => (
                  <button
                    key={name}
                    type="button"
                    className={`chip ${form.category === name ? 'is-active' : ''}`}
                    onClick={() => handleChange('category', name)}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="form-field">
            <label htmlFor="tx-title">거래 제목</label>
            <input
              id="tx-title"
              type="text"
              placeholder="예: 점심 식사"
              value={form.title}
              onChange={(e) => handleChange('title', e.target.value)}
            />
            {errors.title && <p className="field-error">{errors.title}</p>}
          </div>

          <div className="form-field">
            <label htmlFor="tx-amount">금액</label>
            <input
              id="tx-amount"
              type="text"
              inputMode="numeric"
              placeholder="숫자만 입력"
              value={form.amount}
              onChange={handleAmountChange}
            />
            {errors.amount && <p className="field-error">{errors.amount}</p>}
          </div>

          <div className="form-field">
            <label htmlFor="tx-memo">메모 (선택)</label>
            <textarea
              id="tx-memo"
              placeholder="간단한 메모"
              value={form.memo}
              onChange={(e) => handleChange('memo', e.target.value)}
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-ghost" onClick={onClose}>
              취소
            </button>
            <button type="submit" className="btn-primary">
              {isEdit ? '수정 완료' : '등록'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TransactionForm;
