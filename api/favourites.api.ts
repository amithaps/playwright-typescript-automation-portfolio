import { type APIRequestContext } from "@playwright/test";

export async function getFavourites(
  request: APIRequestContext,
  authToken: string,
) {
  return await request.get(
    "https://api.practicesoftwaretesting.com/favorites",
    {
      headers: { Authorization: `Bearer ${authToken}` },
    },
  );
}

export async function addFavourite(
  request: APIRequestContext,
  authToken: string,
  productId: string,
) {
  return await request.post(
    "https://api.practicesoftwaretesting.com/favorites",
    {
      headers: { Authorization: `Bearer ${authToken}` },
      data: { product_id: productId },
    },
  );
}

export async function deleteFavourite(
  request: APIRequestContext,
  authToken: string,
  favouriteId: string,
) {
  return await request.delete(
    `https://api.practicesoftwaretesting.com/favorites/${favouriteId}`,
    {
      headers: { Authorization: `Bearer ${authToken}` },
    },
  );
}
