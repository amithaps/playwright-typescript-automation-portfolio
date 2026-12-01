import { favouritesTest as test } from "../../fixtures/favourites";
import { expect } from "@playwright/test";
import productData from "../../data/stateful-products.json";
import { addFavourite } from "../../api/favourites.api";
import { searchProducts } from "../../api/products.api";

test("TC08 - Verify worker identity and Combination Pliers as the only favourite", async ({
  page,
  request,
  workerAccount,
  favouritesCleanup,
}) => {
  await page.goto("/account");
  await expect(page.getByRole("heading", { name: "My account" })).toBeVisible();
  const state = await page.context().storageState();
  const authToken = state.origins
    .find((item) => item.origin === "https://practicesoftwaretesting.com")
    ?.localStorage.find((item) => item.name === "auth-token")?.value;

  if (!authToken) {
    throw new Error("Authentication token not found");
  }
  const response = await request.get(
    "https://api.practicesoftwaretesting.com/users/me",
    {
      headers: { Authorization: `Bearer ${authToken}` },
    },
  );
  expect(response.status()).toBe(200);
  const customer = await response.json();
  expect(customer.email).toBe(workerAccount.email);

  const searchResponse = await searchProducts(
    request,
    productData.productA.name,
  );
  expect(searchResponse.ok()).toBeTruthy();

  const searchResult = (await searchResponse.json()) as {
    data: { id: string; name: string }[];
  };
  const productA = searchResult.data.find(
    (product) => product.name === productData.productA.name,
  );
  if (!productA) {
    throw new Error(`Product not found: ${productData.productA.name}`);
  }

  const responseFav = await addFavourite(request, authToken, productA.id);
  expect(responseFav.ok()).toBeTruthy();
  const favourite = await responseFav.json();
  expect(favourite.id).toMatch(/\S/);

  favouritesCleanup(favourite.id);

  await page.getByRole("link", { name: "Favorites" }).click();
  await expect(
    page.getByRole("heading", { name: productData.productA.name, level: 5 }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { level: 5 })).toHaveCount(1);
});

test("TC09 - Verify worker profile and Bolt Cutters and Claw Hammer as the only favourites", async ({
  page,
  request,
  workerAccount,
  favouritesCleanup,
}) => {
  await page.goto("/account");
  await page.getByRole("link", { name: "Profile" }).click();
  await expect(
    page.getByRole("heading", { name: "Profile", level: 1 }),
  ).toBeVisible();
  await expect(
    page.getByRole("textbox", { name: "Email address" }),
  ).toHaveValue(workerAccount.email);
  const state = await page.context().storageState();
  const authToken = state.origins
    .find((item) => item.origin === "https://practicesoftwaretesting.com")
    ?.localStorage.find((item) => item.name === "auth-token")?.value;

  if (!authToken) {
    throw new Error("Authentication token not found");
  }

  const searchResponseB = await searchProducts(
    request,
    productData.productB.name,
  );
  expect(searchResponseB.ok()).toBeTruthy();

  const searchResultB = (await searchResponseB.json()) as {
    data: { id: string; name: string }[];
  };
  const productB = searchResultB.data.find(
    (product) => product.name === productData.productB.name,
  );
  if (!productB) {
    throw new Error(`Product not found: ${productData.productB.name}`);
  }

  const searchResponseC = await searchProducts(
    request,
    productData.productC.name,
  );
  expect(searchResponseC.ok()).toBeTruthy();

  const searchResultC = (await searchResponseC.json()) as {
    data: { id: string; name: string }[];
  };
  const productC = searchResultC.data.find(
    (product) => product.name === productData.productC.name,
  );
  if (!productC) {
    throw new Error(`Product not found: ${productData.productC.name}`);
  }

  const responseFavB = await addFavourite(request, authToken, productB.id);
  expect(responseFavB.ok()).toBeTruthy();
  const favouriteB = await responseFavB.json();
  expect(favouriteB.id).toMatch(/\S/);
  favouritesCleanup(favouriteB.id);

  const responseFavC = await addFavourite(request, authToken, productC.id);
  expect(responseFavC.ok()).toBeTruthy();
  const favouriteC = await responseFavC.json();
  expect(favouriteC.id).toMatch(/\S/);
  favouritesCleanup(favouriteC.id);

  await page.goto("/account/favorites");
  await expect(
    page.getByRole("heading", { name: productData.productB.name, level: 5 }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: productData.productC.name, level: 5 }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { level: 5 })).toHaveCount(2);
});
