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
export async function apiRequest<T>(
  path: string,
  mock: () => T,
  options: RequestInit = {},
): Promise<T> {
  if (!baseUrl) {
    await new Promise((resolve) => setTimeout(resolve, 180));
    return mock();
  }
  let response: Response;
  try {
    response = await fetch(`${baseUrl}${path}`, {
      ...options,
      headers: { "Content-Type": "application/json", ...options.headers },
    });
  } catch {
    throw new ApiError("เชื่อมต่อไม่สำเร็จ กรุณาตรวจสอบเครือข่าย", 0);
  }
  if (!response.ok) {
    throw new ApiError("ไม่สามารถโหลดข้อมูลได้ กรุณาลองใหม่", response.status);
  }
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

export const bookService = {
  list: () => apiRequest<Book[]>("/books", () => books),
  get: (id: string) =>
    apiRequest<Book | undefined>(`/books/${encodeURIComponent(id)}`, () =>
      books.find((b) => b.id === id),
    ),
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
