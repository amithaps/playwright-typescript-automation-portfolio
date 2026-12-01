import type { APIRequestContext } from "@playwright/test";

export async function searchProducts(request: APIRequestContext, name: string) {
  return await request.get(
    "https://api.practicesoftwaretesting.com/products/search",
    { params: { q: name } },
  );
}
