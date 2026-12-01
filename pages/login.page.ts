import { Page, Locator } from "@playwright/test";

export class LoginPage {
  private readonly email: Locator;
  private readonly password: Locator;
  private readonly login: Locator;

  constructor(private readonly page: Page) {
    this.email = page.getByRole("textbox", { name: "Email address" });
    this.password = page.getByRole("textbox", { name: "Password" });
    this.login = page.getByRole("button", { name: "Login" });
  }

  async open(): Promise<void> {
    await this.page.goto("https://practicesoftwaretesting.com/auth/login");
  }

  async signIn(email: string, password: string): Promise<void> {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.login.click();
  }
}
