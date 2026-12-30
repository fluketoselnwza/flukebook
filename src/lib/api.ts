import { books, chapters, novels, type Book } from "./data";

export class ApiError extends Error {
  constructor(
    message: string,
    public status = 500,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/** Leave unset for the local demo. Only public API origins belong in this variable. */
const baseUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");
const catalogKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export async function apiRequest<T>(
  path: string,
  mock: () => T,
  options: RequestInit = {},
): Promise<T> {
  if (!baseUrl) {
    await new Promise((resolve) => setTimeout(resolve, 180));
    return mock();
  }
  return requestJson<T>(`${baseUrl}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers },
  });
}

async function requestJson<T>(url: string, options: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(url, options);
  } catch {
    throw new ApiError("เชื่อมต่อไม่สำเร็จ กรุณาตรวจสอบเครือข่าย", 0);
  }
  if (!response.ok) {
    throw new ApiError("ไม่สามารถโหลดข้อมูลได้ กรุณาลองใหม่", response.status);
  }
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

function supabaseBooks(filters: Record<string, string>) {
  if (!supabaseUrl || !catalogKey?.startsWith("sb_publishable_")) {
    throw new ApiError("กรุณาตั้งค่า URL และ Publishable key ของ Supabase");
  }

  const query = new URLSearchParams({
    select: "id,title,author,category,price,rating,color,accent,cover,subtitle",
    ...filters,
  });
  return requestJson<Book[]>(`${supabaseUrl}/rest/v1/flukebook_books?${query}`, {
    headers: { apikey: catalogKey },
  });
}

export const bookService = {
  async list() {
    if (catalogKey && !baseUrl) {
      // The detail and reader pages use the demo data for these IDs.
      return supabaseBooks({
        id: `in.(${books.map((book) => book.id).join(",")})`,
        order: "display_order.asc,id.asc",
      });
    }
    return apiRequest<Book[]>("/books", () => books);
  },
  async get(id: string) {
    if (catalogKey && !baseUrl) {
      const [book] = await supabaseBooks({ id: `eq.${id}`, limit: "1" });
      return book;
    }
    return apiRequest<Book | undefined>(`/books/${encodeURIComponent(id)}`, () =>
      books.find((b) => b.id === id),
    );
  },
};
export const novelService = {
  list: () => apiRequest("/novels", () => novels),
  chapters: (id: string) =>
    apiRequest(`/novels/${encodeURIComponent(id)}/chapters`, () => chapters),
};
export type Profile = { name: string; email: string; notifications: boolean };
export const accountService = {
  get: () =>
    apiRequest<Profile>("/account", () => ({
      name: "Fluke Reader",
      email: "reader@flukebook.demo",
      notifications: true,
    })),
  update: (profile: Profile) =>
    apiRequest<Profile>("/account", () => profile, {
      method: "PATCH",
      body: JSON.stringify(profile),
    }),
};
export const libraryService = {
  list: () =>
    apiRequest<string[]>("/library", () => books.slice(0, 2).map((b) => b.id)),
  saveProgress: (bookId: string, chapter: number) =>
    apiRequest("/library/progress", () => ({ bookId, chapter }), {
      method: "PUT",
      body: JSON.stringify({ bookId, chapter }),
    }),
};
