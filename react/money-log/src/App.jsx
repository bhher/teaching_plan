import { useState, useMemo } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import SearchFilter from './components/SearchFilter';
import TransactionList from './components/TransactionList';
import Statistics from './components/Statistics';
import TransactionForm from './components/TransactionForm';
import ConfirmModal from './components/ConfirmModal';
import { useTransactions } from './hooks/useTransactions';
import './App.css';

const INITIAL_FILTERS = {
  startDate: '',
  endDate: '',
  type: 'all',
  category: 'all',
  keyword: '',
};

/**
 * App — 4단계: 등록 저장까지 연결
 *
 * 등록 흐름:
 * 1. Header "+ 거래 등록" → isFormOpen = true
 * 2. TransactionForm에서 검증 통과 → onSubmit(formData)
 * 3. addTransaction(formData) → transactions 변경
 * 4. 목록·대시보드가 자동으로 다시 그려짐
 */
function App() {
  const {
    transactions,
    selectedMonth,
    goPrevMonth,
    goNextMonth,
    summary,
    addTransaction,
    updateTransaction,
  } = useTransactions();

  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTx, setEditingTx] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  /**
   * 즐겨찾기 카테고리:
   * 거래에 가장 많이 쓰인 카테고리 상위 4개
   * (useMemo: transactions가 바뀔 때만 다시 계산)
   */
  const favoriteCategories = useMemo(() => {
    const countMap = {};
    transactions.forEach((tx) => {
      countMap[tx.category] = (countMap[tx.category] || 0) + 1;
    });

    return Object.keys(countMap)
      .sort((a, b) => countMap[b] - countMap[a])
      .slice(0, 4);
  }, [transactions]);

  function handleFilterChange(field, value) {
    setFilters((prev) => ({ ...prev, [field]: value }));
  }

  function handleFilterReset() {
    setFilters(INITIAL_FILTERS);
  }

  function handleAddClick() {
    setEditingTx(null);
    setIsFormOpen(true);
  }

  function handleEdit(id) {
    const found = transactions.find((tx) => tx.id === id);
    if (!found) return;
    setEditingTx(found);
    setIsFormOpen(true);
  }

  function handleDeleteRequest(id) {
    setDeleteId(id);
  }

  function handleDeleteConfirm() {
    alert(`삭제 기능은 5단계에서 연결합니다. (id: ${deleteId})`);
    setDeleteId(null);
  }

  function closeForm() {
    setIsFormOpen(false);
    setEditingTx(null);
  }

  /** 폼에서 등록/수정 완료 시 */
  function handleFormSubmit(formData) {
    if (editingTx) {
      // 수정 저장 (목록 갱신은 5단계 범위와 겹치지만 같은 폼이라 함께 연결)
      updateTransaction(editingTx.id, formData);
    } else {
      addTransaction(formData);
    }
    closeForm();
  }

  return (
    <div className="app">
      <Header onAddClick={handleAddClick} />

      <main className="main">
        <Dashboard
          selectedMonth={selectedMonth}
          summary={summary}
          onPrevMonth={goPrevMonth}
          onNextMonth={goNextMonth}
        />

        <SearchFilter
          filters={filters}
          onChange={handleFilterChange}
          onReset={handleFilterReset}
        />

        <TransactionList
          transactions={transactions}
          onEdit={handleEdit}
          onDelete={handleDeleteRequest}
        />

        <Statistics
          transactions={transactions}
          selectedMonth={selectedMonth}
        />
      </main>

      <TransactionForm
        isOpen={isFormOpen}
        initialData={editingTx}
        favoriteCategories={favoriteCategories}
        onClose={closeForm}
        onSubmit={handleFormSubmit}
      />

      <ConfirmModal
        isOpen={deleteId != null}
        message="이 거래를 삭제할까요? (실제 삭제는 5단계)"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}

export default App;
