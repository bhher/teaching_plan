"""모듈 6 · 7교시: 작은 문의 분류 파인튜닝

데이터가 적어 점수보다 학습 절차 확인이 목적이다.
처음 실행 시 모델 파일을 내려받는다.
"""
import torch
from torch.utils.data import DataLoader, Dataset
from transformers import AutoModelForSequenceClassification, AutoTokenizer

MODEL_NAME = "distilbert-base-multilingual-cased"
LABELS = ["배송", "품질", "결제"]
label2id = {name: i for i, name in enumerate(LABELS)}

rows = [
    ("택배가 아직 도착하지 않았습니다.", "배송"),
    ("배송 조회가 멈춘 지 사흘입니다.", "배송"),
    ("상자가 찌그러진 채로 왔습니다.", "품질"),
    ("전원이 켜지지 않는 제품이 있습니다.", "품질"),
    ("카드 결제가 두 번 청구되었습니다.", "결제"),
    ("영수증 금액이 주문과 다릅니다.", "결제"),
    ("배송지를 변경하고 싶습니다.", "배송"),
    ("구성품이 하나 빠져 있습니다.", "품질"),
    ("환불 금액이 아직 입금되지 않았습니다.", "결제"),
    ("오늘 받기로 한 택배가 오지 않았습니다.", "배송"),
    ("화면이 켜졌다가 바로 꺼집니다.", "품질"),
    ("결제 취소를 했는데 청구가 유지됩니다.", "결제"),
]
train_rows = rows[:9]
eval_rows = rows[9:]

tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)
model = AutoModelForSequenceClassification.from_pretrained(
    MODEL_NAME, num_labels=len(LABELS)
)

class InquiryDataset(Dataset):
    def __init__(self, items):
        self.items = items

    def __len__(self):
        return len(self.items)

    def __getitem__(self, idx):
        text, label = self.items[idx]
        encoded = tokenizer(text, truncation=True, padding="max_length", max_length=32, return_tensors="pt")
        item = {k: v.squeeze(0) for k, v in encoded.items()}
        item["labels"] = torch.tensor(label2id[label])
        return item

def predict(text: str) -> str:
    model.eval()
    encoded = tokenizer(text, return_tensors="pt", truncation=True, max_length=32)
    with torch.no_grad():
        logits = model(**encoded).logits
    return LABELS[int(logits.argmax(dim=1))]

print("=== 학습 전 ===")
for text, label in eval_rows:
    print(f"정답 {label} / 예측 {predict(text)} / {text}")

loader = DataLoader(InquiryDataset(train_rows), batch_size=3, shuffle=True)
optimizer = torch.optim.AdamW(model.parameters(), lr=5e-5)

model.train()
for epoch in range(1, 4):
    total = 0.0
    for batch in loader:
        optimizer.zero_grad()
        out = model(**batch)
        out.loss.backward()
        optimizer.step()
        total += out.loss.item()
    print(f"epoch {epoch} loss {total / len(loader):.4f}")

print("=== 학습 후 ===")
correct = 0
for text, label in eval_rows:
    pred = predict(text)
    correct += int(pred == label)
    print(f"정답 {label} / 예측 {pred} / {text}")
print(f"평가 정확도: {correct}/{len(eval_rows)}")
