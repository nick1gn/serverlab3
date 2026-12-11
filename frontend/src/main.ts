import "./style.css";

const input = document.querySelector<HTMLTextAreaElement>("#input")!;
const result = document.querySelector<HTMLOListElement>("#result")!;
const error = document.querySelector<HTMLParagraphElement>("#error")!;
const sortButton = document.querySelector<HTMLButtonElement>("#sort")!;

document.querySelector("#clear")!.addEventListener("click", () => {
  input.value = "";
  result.innerHTML = "";
  error.textContent = "";
});

sortButton.addEventListener("click", async () => {
  const items = input.value
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  result.innerHTML = "";
  error.textContent = "";

  if (items.length === 0) {
    error.textContent = "Введите хотя бы одну строку.";
    return;
  }

  sortButton.disabled = true;
  try {
    const response = await fetch("http://localhost:3000/api/sort", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items }),
    });
    const data = await response.json();

    if (!response.ok) {
      error.textContent = data.error ?? "Ошибка сервера.";
      return;
    }

    for (const item of data.sorted) {
      const li = document.createElement("li");
      li.textContent = item;
      result.appendChild(li);
    }
  } catch {
    error.textContent = "Сервер недоступен. Запустите backend на порту 3000.";
  } finally {
    sortButton.disabled = false;
  }
});