// ============================================================
// 3단계: 검색어 & 카테고리 필터 (제어 컴포넌트와 파생 데이터)
//
// 최종 컴포넌트 계층
//   ShopPage (cart, keyword, category 상태 + 비즈니스 로직)
//    ├── SearchBar     (검색어 입력 & 카테고리 선택: 제어 컴포넌트)
//    ├── ProductList   (filteredProducts 표시, 결과 없으면 안내 문구)
//    │    └── ProductItem
//    └── CartSummary   (목록, 수량/삭제, 총 금액)
//
// 설계 체크포인트
//   - 원본 보존: PRODUCTS 를 setState 로 덮어쓰면 검색어를 지웠을 때 복구할 수 없다.
//     원본은 그대로 두고 filteredProducts 를 "계산"해서 ProductList 에 넘긴다.
//   - 토론: ProductList 만 있는 화면이라면 keyword 상태는 ShopPage 와 ProductList 중
//     어디에 두는 게 좋을까? (State Colocation: 쓰는 곳 가까이에 둔다)
// ============================================================
import { useState } from "react";

const PRODUCTS = [
  { id: 1, name: "기계식 키보드", price: 89000, category: "입력장치" },
  { id: 2, name: "무선 마우스", price: 45000, category: "입력장치" },
  { id: 3, name: "모니터 암", price: 62000, category: "거치대" },
  { id: 4, name: "USB-C 허브", price: 34000, category: "주변기기" },
];

const CATEGORIES = ["전체", "입력장치", "거치대", "주변기기"];

// 제어 컴포넌트: 입력값(keyword, category)은 부모 state 가 쥐고, 변경은 콜백으로 알린다.
function SearchBar({ keyword, category, onKeywordChange, onCategoryChange }) {
  return (
    <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
      <input
        type="text"
        value={keyword}
        onChange={(e) => onKeywordChange(e.target.value)}
        placeholder="상품명 검색..."
      />
      <select value={category} onChange={(e) => onCategoryChange(e.target.value)}>
        {CATEGORIES.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>
    </div>
  );
}

function ProductItem({ product, onAdd }) {
  return (
    <div style={{ border: "1px solid #ddd", padding: 12, borderRadius: 8, width: 160 }}>
      <small style={{ color: "#666" }}>{product.category}</small>
      <div style={{ fontWeight: "bold", margin: "4px 0" }}>{product.name}</div>
      <div style={{ marginBottom: 8 }}>{product.price.toLocaleString()}원</div>
      <button onClick={() => onAdd(product)}>담기</button>
    </div>
  );
}

function ProductList({ products, onAdd }) {
  // 결과가 없으면 안내 문구만 보여 주고 끝냄 (조기 return)
  if (products.length === 0) {
    return <p>조건에 맞는 상품이 없습니다.</p>;
  }

  return (
    <section>
      <h3>상품 목록 ({products.length}개)</h3>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        {products.map((item) => (
          <ProductItem key={item.id} product={item} onAdd={onAdd} />
        ))}
      </div>
    </section>
  );
}

function CartSummary({ items, onChangeQty, onRemove }) {
  const totalCount = items.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <section style={{ marginTop: 24 }}>
      <h3>장바구니 ({totalCount}개)</h3>
      {items.length === 0 ? (
        <p>장바구니가 비어 있습니다.</p>
      ) : (
        <>
          <ul>
            {items.map((item) => (
              <li key={item.id} style={{ marginBottom: 8 }}>
                {item.name} — {(item.price * item.qty).toLocaleString()}원{" "}
                <button onClick={() => onChangeQty(item.id, -1)}>-</button>
                <span style={{ margin: "0 8px" }}>{item.qty}</span>
                <button onClick={() => onChangeQty(item.id, 1)}>+</button>
                <button onClick={() => onRemove(item.id)} style={{ marginLeft: 8 }}>
                  삭제
                </button>
              </li>
            ))}
          </ul>
          <strong>총 결제금액: {totalPrice.toLocaleString()}원</strong>
        </>
      )}
    </section>
  );
}

export default function ShopPage() {
  const [cart, setCart] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("전체");

  // 파생 데이터: 원본 PRODUCTS 는 건드리지 않고, 조건(AND)에 맞는 새 배열을 계산
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = category === "전체" || product.category === category;
    const matchesKeyword = product.name
      .toLowerCase()
      .includes(keyword.trim().toLowerCase());
    return matchesCategory && matchesKeyword;
  });

  const handleAdd = (product) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const handleChangeQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemove = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <main style={{ padding: 20 }}>
      <SearchBar
        keyword={keyword}
        category={category}
        onKeywordChange={setKeyword}
        onCategoryChange={setCategory}
      />
      <ProductList products={filteredProducts} onAdd={handleAdd} />
      <CartSummary
        items={cart}
        onChangeQty={handleChangeQty}
        onRemove={handleRemove}
      />
    </main>
  );
}
