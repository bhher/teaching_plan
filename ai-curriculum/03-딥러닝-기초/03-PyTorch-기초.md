# 3교시. PyTorch 텐서와 자동미분

## 실습 코드

```python
import torch

x = torch.tensor([[1.0, 2.0], [3.0, 4.0]])
w = torch.tensor([[0.5], [1.5]], requires_grad=True)

y = x @ w                 # 행렬 곱
loss = y.sum()
loss.backward()           # w에 대한 기울기를 자동 계산

print("x 모양:", x.shape)
print("예측:\n", y)
print("기울기:\n", w.grad)
print("GPU:", torch.cuda.is_available())
```

## 설명
- `tensor`는 다차원 숫자 배열입니다. NumPy 배열과 비슷하지만 기울기 계산과 GPU 연산을 지원합니다.
- `requires_grad=True`인 값에 대해 `backward()`가 기울기를 계산합니다.
- 이 기울기를 이용해 가중치를 고치는 일은 다음 교시의 `optimizer`가 합니다.

## 실습 문제
`x`의 모양 `(2, 2)`와 `w`의 모양 `(2, 1)`을 곱한 `y`의 모양을 먼저 예상한 뒤 코드로 확인하세요.

### 정답
`(2, 1)`
