// ============================================================
// 1단계: 상품 목록 렌더링 & 장바구니 담기 (기초 Props 와 단방향 흐름)
//
// 컴포넌트 계층
//   ShopPage (cart 상태 + handleAdd)
//    ├── ProductList
//    │    └── ProductItem  ([담기] 클릭 → onAdd 콜백)
//    └── CartSummary       (장바구니 목록 + 총 금액)
//
// 설계 체크포인트
//   - 상태 위치: cart 는 ProductList(담기 트리거)와 CartSummary(목록 표시)가
//                모두 관련되므로 공통 부모인 ShopPage 에 둔다.
//   - 파생 값  : totalPrice 는 useState 로 만들지 않고 reduce 로 렌더링할 때 계산한다.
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

function CartSummary({ items }) {
  // 파생 값: 별도 state 없이 렌더링할 때마다 계산
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <section style={{ marginTop: 24 }}>
      <h3>장바구니</h3>
      {items.length === 0 ? (
        <p>장바구니가 비어 있습니다.</p>
      ) : (
        <>
          <ul>
            {items.map((item) => (
              <li key={item.id}>
                {item.name} - {item.price.toLocaleString()}원 × {item.qty}개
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

  // [담기]: 이미 있으면 qty +1, 없으면 qty 1 로 새로 추가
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

  return (
    <main style={{ padding: 20 }}>
      <ProductList products={PRODUCTS} onAdd={handleAdd} />
      <CartSummary items={cart} />
    </main>
  );
}
