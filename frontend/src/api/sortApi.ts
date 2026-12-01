
export interface SortResponse {
    success: boolean;
    algorithm?: string;
    input?: string[];
    sorted?: string[];
    count?: number;
    error?: string;
}

const API_URL = "http://localhost:3000/api/sort";

export async function sortStrings(items: string[]): Promise<SortResponse> {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ items })
    });

    const data: SortResponse = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Ошибка сервера");
    }

    return data;
}
