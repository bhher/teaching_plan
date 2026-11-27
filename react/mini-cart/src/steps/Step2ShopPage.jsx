// ============================================================
// 2단계: 수량 조절(+ / -) 및 항목 삭제 (불변성 배열 연산)
//
// 1단계에서 바뀐 곳
//   - CartSummary : [-] [+] [삭제] 버튼, 장바구니 (N개) 표시
//   - ShopPage    : handleChangeQty, handleRemove 추가
//
// 설계 체크포인트
//   - handleChangeQty 에서 .map(...) 으로 수량을 바꾼 뒤 곧바로
//     .filter((item) => item.qty > 0) 를 체이닝하면,
//     조건문 없이 수량 0 이하 항목이 자동으로 정리된다.
// ============================================================
import { useState } from "react";

const PRODUCTS = [
  { id: 1, name: "기계식 키보드", price: 89000, category: "입력장치" },
  { id: 2, name: "무선 마우스", price: 45000, category: "입력장치" },
  { id: 3, name: "모니터 암", price: 62000, category: "거치대" },
  { id: 4, name: "USB-C 허브", price: 34000, category: "주변기기" },
];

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
  return (
    <section>
      <h3>상품 목록</h3>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        {products.map((item) => (
          <ProductItem key={item.id} product={item} onAdd={onAdd} />
        ))}
      </div>
    </section>
  );
}

function CartSummary({ items, onChangeQty, onRemove }) {
  // 파생 값 두 개: 총 수량, 총 금액 (둘 다 state 로 만들지 않음)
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

  // 수량 변경: delta 는 +1 또는 -1.
  // map 으로 바꾼 뒤 filter 로 0 이하를 제거 → 수량 1에서 [-] 누르면 자동 삭제
  const handleChangeQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  // 삭제: 수량과 상관없이 해당 id 만 빼고 남김
  const handleRemove = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <main style={{ padding: 20 }}>
      <ProductList products={PRODUCTS} onAdd={handleAdd} />
      <CartSummary items={cart} onChangeQty={handleChangeQty} onRemove={handleRemove} />
    </main>
  );
}
