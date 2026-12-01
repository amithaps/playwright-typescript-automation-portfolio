import { statefulTest as base } from "./stateful";
import { expect } from "@playwright/test";
import { getFavourites, deleteFavourite } from "../api/favourites.api";

type FavouritesFixtures = {
  favouritesCleanup: (favouriteId: string) => void;
};

export const favouritesTest = base.extend<FavouritesFixtures>({
  favouritesCleanup: async ({ page, request }, use) => {
    const favouriteIds: string[] = [];
    const state = await page.context().storageState();
    const authToken = state.origins
      .find((item) => item.origin === "https://practicesoftwaretesting.com")
      ?.localStorage.find((item) => item.name === "auth-token")?.value;

    if (!authToken) {
      throw new Error("Authentication token not found");
    }

    const existingResponse = await getFavourites(request, authToken);
    expect(existingResponse.ok()).toBeTruthy();

    const existingFavourites = (await existingResponse.json()) as {
      id: string;
    }[];

    for (const favourite of existingFavourites) {
      const deleteResponse = await deleteFavourite(
        request,
        authToken,
        favourite.id,
      );
      expect(deleteResponse.status()).toBe(204);
    }

    await use((favouriteId: string) => {
      favouriteIds.push(favouriteId);
    });

    for (const favouriteId of favouriteIds) {
      const response = await deleteFavourite(request, authToken, favouriteId);
      expect(response.status()).toBe(204);
    }
  },
});
