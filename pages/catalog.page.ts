import { Locator, Page } from "@playwright/test";

export class CatalogPage {
  private readonly searchInput: Locator;
  private readonly searchButton: Locator;
  private readonly searchResult: Locator;
  readonly productCards: Locator;

  constructor(private readonly page: Page) {
    this.searchInput = page.getByRole("textbox", { name: "Search" });
    this.searchButton = page.getByRole("button", {
      name: "Search",
      exact: true,
    });
    this.searchResult = page.getByTestId("search-result-count");
    this.productCards = page.locator("a.card");
  }

  async open(): Promise<void> {
    await this.page.goto("https://practicesoftwaretesting.com/");
  }

  async search(term: string): Promise<void> {
    await this.searchInput.fill(term);
    await this.searchButton.click();
  }

  private categoryCheckBox(category: string): Locator {
    return this.page.getByRole("checkbox", {
      name: category,
      exact: true,
    });
  }

  async filterByCategory(category: string): Promise<void> {
    await this.categoryCheckBox(category).check();
  }

  getSearchProduct(productName: string): Locator {
    return this.page.getByAltText(productName, { exact: true });
  }

  async getSearchString(): Promise<string> {
    return await this.searchResult.innerText();
  }
}
