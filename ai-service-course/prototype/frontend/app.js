const form = document.querySelector("#inquiry-form");
const errorBox = document.querySelector("#error");
const listBox = document.querySelector("#list");
const emptyBox = document.querySelector("#empty");

async function loadInquiries() {
  const response = await fetch("/api/inquiries");
  const items = await response.json();
  renderList(items);
}

function renderList(items) {
  listBox.replaceChildren();
  emptyBox.hidden = items.length > 0;
  for (const item of items) {
    const card = document.createElement("article");
    card.className = "card";

    const title = document.createElement("h3");
    title.textContent = item.title;

    const content = document.createElement("p");
    content.textContent = item.content;

    const meta = document.createElement("p");
    meta.className = "meta";
    meta.textContent = `${item.status} · ${item.created_at}`;

    const actions = document.createElement("div");
    actions.className = "actions";
    for (const status of ["처리중", "완료"]) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = status;
      button.addEventListener("click", () => changeStatus(item.id, status));
      actions.append(button);
    }

    card.append(title, content, meta, actions);
    listBox.append(card);
  }
}

async function changeStatus(id, status) {
  const response = await fetch(`/api/inquiries/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  if (!response.ok) {
    const data = await response.json();
    errorBox.textContent = data.error || "상태를 바꾸지 못했습니다.";
    return;
  }
  errorBox.textContent = "";
  await loadInquiries();
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  errorBox.textContent = "";
  const response = await fetch("/api/inquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: document.querySelector("#title").value,
      content: document.querySelector("#content").value,
    }),
  });
  const data = await response.json();
  if (!response.ok) {
    errorBox.textContent = data.error || "등록하지 못했습니다.";
    return;
  }
  form.reset();
  await loadInquiries();
});

loadInquiries();
