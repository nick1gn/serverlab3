export const MAX_ITEMS = 10000;
export const MAX_ITEM_LENGTH = 1000;

export interface SortRequest {
  items: string[];
}

export type ValidationResult =
  | { valid: true; items: string[] }
  | { valid: false; error: string; status: number };

export function validateSortRequest(body: unknown): ValidationResult {
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return { valid: false, status: 400, error: "Тело запроса должно быть JSON-объектом." };
  }
  const request = body as Record<string, unknown>;
  if (!("items" in request)) {
    return { valid: false, status: 400, error: "Отсутствует обязательное поле 'items'." };
  }
  if (!Array.isArray(request.items)) {
    return { valid: false, status: 400, error: "Поле 'items' должно быть массивом строк." };
  }
  if (request.items.length === 0) {
    return { valid: false, status: 400, error: "Массив строк не может быть пустым." };
  }
  if (request.items.length > MAX_ITEMS) {
    return { valid: false, status: 413, error: `Превышен лимит: максимум ${MAX_ITEMS} элементов.` };
  }
  for (let i = 0; i < request.items.length; i++) {
    const item = request.items[i];
    if (typeof item !== "string") {
      return { valid: false, status: 400, error: `Элемент с индексом ${i} должен быть строкой.` };
    }
    if (item.trim().length === 0) {
      return { valid: false, status: 400, error: `Элемент с индексом ${i} не должен быть пустым.` };
    }
    if (item.length > MAX_ITEM_LENGTH) {
      return { valid: false, status: 400, error: `Элемент с индексом ${i} превышает ${MAX_ITEM_LENGTH} символов.` };
    }
  }
  return { valid: true, items: request.items as string[] };
}