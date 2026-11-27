import { useState } from 'react';
import { SAMPLE_TRANSACTIONS } from '../utils/sampleData';
import { toYearMonth } from '../utils/format';

/**
 * useTransactions — 거래 목록 상태 + 등록(4단계)
 *
 * addTransaction:
 * 1) 새 id를 만들고
 * 2) 기존 배열 앞에 새 거래를 붙인 새 배열로 setState
 * → React가 화면을 다시 그림 (목록·대시보드 자동 갱신)
 */
export function useTransactions() {
  const [transactions, setTransactions] = useState(SAMPLE_TRANSACTIONS);

  const [selectedMonth, setSelectedMonth] = useState(() =>
    toYearMonth(new Date())
  );

  function goPrevMonth() {
    const [y, m] = selectedMonth.split('-').map(Number);
    const date = new Date(y, m - 2, 1);
    setSelectedMonth(toYearMonth(date));
  }

  function goNextMonth() {
    const [y, m] = selectedMonth.split('-').map(Number);
    const date = new Date(y, m, 1);
    setSelectedMonth(toYearMonth(date));
  }

  /**
   * 새 거래 등록
   * formData: { type, date, category, title, amount, memo }
   * amount는 숫자여야 함
   */
  function addTransaction(formData) {
    setTransactions((prev) => {
      // 기존 id 중 가장 큰 값 + 1 (빈 배열이면 1)
      const maxId = prev.reduce((max, tx) => Math.max(max, tx.id), 0);

      const newTx = {
        id: maxId + 1,
        type: formData.type,
        date: formData.date,
        category: formData.category,
        title: formData.title.trim(),
        amount: Number(formData.amount),
        memo: (formData.memo || '').trim(),
      };

      // 불변성: prev를 직접 push하지 않고 새 배열 반환
      return [newTx, ...prev];
    });
  }

  /**
   * 수정은 5단계에서 본격 사용.
   * 폼이 수정 모드로 열릴 수 있어 미리 연결해 둡니다.
   */
  function updateTransaction(id, formData) {
    setTransactions((prev) =>
      prev.map((tx) =>
        tx.id === id
          ? {
              ...tx,
              type: formData.type,
              date: formData.date,
              category: formData.category,
              title: formData.title.trim(),
              amount: Number(formData.amount),
              memo: (formData.memo || '').trim(),
            }
          : tx
      )
    );
  }

  const monthTransactions = transactions.filter((tx) =>
    tx.date.startsWith(selectedMonth)
  );

  const totalIncome = monthTransactions
    .filter((tx) => tx.type === 'income')
    .reduce((sum, tx) => sum + tx.amount, 0);

  const totalExpense = monthTransactions
    .filter((tx) => tx.type === 'expense')
    .reduce((sum, tx) => sum + tx.amount, 0);

  const summary = {
    totalIncome,
    totalExpense,
    balance: totalIncome - totalExpense,
    count: monthTransactions.length,
  };

  const sortedTransactions = [...transactions].sort((a, b) => {
    if (a.date === b.date) return b.id - a.id;
    return a.date < b.date ? 1 : -1;
  });

  return {
    transactions: sortedTransactions,
    selectedMonth,
    goPrevMonth,
    goNextMonth,
    summary,
    addTransaction,
    updateTransaction,
  };
}
