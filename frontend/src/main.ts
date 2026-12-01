
import "./style.css";
import { sortStrings } from "./api/sortApi";

const app = document.querySelector<HTMLDivElement>("#app");

if (!app) {
    throw new Error("Не найден элемент #app");
}

app.innerHTML = `
    <main class="container">
        <header class="header">
            <div class="logo">S</div>
            <div>
                <h1>String Sorter</h1>
                <p>Сервис сортировки строковых массивов</p>
            </div>
            <div class="status">
                <span class="status-dot"></span>
                API Ready
            </div>
        </header>

        <section class="intro">
            <span class="eyebrow">LABORATORY WORK №3 · VARIANT №9</span>
            <h2>Сортировка строк<br><span>за секунду.</span></h2>
            <p>
                Введи список строк, и сервер отсортирует их
                по возрастанию с помощью алгоритма QuickSort.
            </p>
        </section>

        <section class="workspace">
            <div class="section-heading">
                <div>
                    <h3>Входные данные</h3>
                    <p>Каждая строка — отдельный элемент массива</p>
                </div>
                <span class="counter" id="input-count">0 элементов</span>
            </div>

            <textarea
                id="input"
                placeholder="Например:&#10;груша&#10;яблоко&#10;апельсин&#10;банан"
                spellcheck="false"
            ></textarea>

            <div class="actions">
                <div class="presets">
                    <button class="preset" data-preset="fruits">Фрукты</button>
                    <button class="preset" data-preset="cities">Города</button>
                    <button class="preset" data-preset="random">Примеры</button>
                </div>

                <button class="clear-btn" id="clear-btn">
                    Очистить
                </button>
            </div>

            <button class="sort-btn" id="sort-btn">
                <span id="sort-label">Отправить на сервер и отсортировать</span>
                <span class="arrow">→</span>
            </button>
        </section>

        <section class="result-section" id="result-section" hidden>
            <div class="section-heading">
                <div>
                    <h3>Результат сортировки</h3>
                    <p>Данные получены от Backend</p>
                </div>
                <span class="success-label">Успешно</span>
            </div>

            <div class="result-card">
                <div class="result-meta">
                    <span>ALGORITHM</span>
                    <strong id="algorithm">QuickSort</strong>
                </div>

                <div class="result-meta">
                    <span>ELEMENTS</span>
                    <strong id="result-count">0</strong>
                </div>

                <div class="result-list" id="result-list"></div>
            </div>
        </section>

        <div class="error-box" id="error-box" hidden></div>

        <footer>
            <span>STRING SORTER</span>
            <span>Node.js · Express · TypeScript · Vite</span>
        </footer>
    </main>
`;

const input = document.querySelector<HTMLTextAreaElement>("#input")!;
const sortButton = document.querySelector<HTMLButtonElement>("#sort-btn")!;
const clearButton = document.querySelector<HTMLButtonElement>("#clear-btn")!;
const inputCount = document.querySelector<HTMLSpanElement>("#input-count")!;
const resultSection = document.querySelector<HTMLElement>("#result-section")!;
const resultList = document.querySelector<HTMLDivElement>("#result-list")!;
const errorBox = document.querySelector<HTMLDivElement>("#error-box")!;

function getItems(): string[] {
    return input.value
        .split(/\r?\n/)
        .filter(item => item.trim().length > 0);
}

function updateCounter(): void {
    inputCount.textContent = `${getItems().length} элементов`;
}

input.addEventListener("input", updateCounter);

const presets: Record<string, string[]> = {
    fruits: ["груша", "яблоко", "апельсин", "банан"],
    cities: ["Минск", "Москва", "Берлин", "Варшава"],
    random: ["Zebra", "Apple", "Orange", "Banana"]
};

document.querySelectorAll<HTMLButtonElement>(".preset")
    .forEach(button => {
        button.addEventListener("click", () => {
            const preset = button.dataset.preset;

            if (preset && presets[preset]) {
                input.value = presets[preset].join("\n");
                updateCounter();
                errorBox.hidden = true;
            }
        });
    });

clearButton.addEventListener("click", () => {
    input.value = "";
    updateCounter();
    resultSection.hidden = true;
    errorBox.hidden = true;
});

sortButton.addEventListener("click", async () => {
    const items = getItems();

    resultSection.hidden = true;
    errorBox.hidden = true;

    if (items.length === 0) {
        errorBox.textContent = "Введите хотя бы одну строку.";
        errorBox.hidden = false;
        return;
    }

    sortButton.disabled = true;
    document.querySelector("#sort-label")!.textContent = "Сортировка...";

    try {
        const response = await sortStrings(items);

        document.querySelector("#algorithm")!.textContent =
            response.algorithm || "QuickSort";

        document.querySelector("#result-count")!.textContent =
            String(response.count ?? 0);

        resultList.innerHTML = "";

        response.sorted?.forEach((item, index) => {
            const element = document.createElement("div");
            element.className = "result-item";

            const number = document.createElement("span");
            number.className = "result-number";
            number.textContent = String(index + 1).padStart(2, "0");

            const value = document.createElement("span");
            value.className = "result-value";
            value.textContent = item;

            element.append(number, value);
            resultList.appendChild(element);
        });

        resultSection.hidden = false;

    } catch (error) {
        errorBox.textContent =
            error instanceof Error
                ? error.message
                : "Сервер недоступен. Проверьте подключение.";

        errorBox.hidden = false;

    } finally {
        sortButton.disabled = false;
        document.querySelector("#sort-label")!.textContent =
            "Отправить на сервер и отсортировать";
    }
});

updateCounter();
