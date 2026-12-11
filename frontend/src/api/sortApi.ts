export interface SortResponse {
  success: boolean;
  algorithm: string;
  input: string[];
  sorted: string[];
  count: number;
}

export async function sortStrings(items: string[]): Promise<SortResponse> {
  let response: Response;
  try {
    response = await fetch("/api/sort", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items }),
    });
  } catch {
    throw new Error("Сервер недоступен. Запустите backend на http://localhost:3000.");
  }

  const data = (await response.json().catch(() => null)) as
    | (SortResponse & { error?: string })
    | null;

  if (!response.ok || !data) {
    throw new Error(data?.error ?? `Ошибка сервера (HTTP ${response.status}).`);
  }
  return data;
}