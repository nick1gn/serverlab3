
export interface SortRequest {
    items: string[];
}

export interface ValidationResult {
    valid: boolean;
    items?: string[];
    error?: string;
}

export function validateSortRequest(
    body: unknown
): ValidationResult {

    if (
        typeof body !== "object" ||
        body === null ||
        Array.isArray(body)
    ) {
        return {
            valid: false,
            error: "Тело запроса должно быть JSON-объектом."
        };
    }

    const request = body as Record<string, unknown>;

    if (!Array.isArray(request.items)) {
        return {
            valid: false,
            error: "Поле 'items' должно быть массивом строк."
        };
    }

    if (request.items.length === 0) {
        return {
            valid: false,
            error: "Массив строк не может быть пустым."
        };
    }

    if (request.items.length > 10000) {
        return {
            valid: false,
            error: "Превышен лимит: максимум 10000 элементов."
        };
    }

    for (let i = 0; i < request.items.length; i++) {
        const item = request.items[i];

        if (typeof item !== "string") {
            return {
                valid: false,
                error: `Элемент с индексом ${i} должен быть строкой.`
            };
        }

        if (item.trim().length === 0) {
            return {
                valid: false,
                error: `Элемент с индексом ${i} не должен быть пустым.`
            };
        }

        if (item.length > 1000) {
            return {
                valid: false,
                error: `Элемент с индексом ${i} превышает 1000 символов.`
            };
        }
    }

    return {
        valid: true,
        items: request.items as string[]
    };
}
