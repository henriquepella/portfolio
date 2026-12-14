import { expect, test, type Page } from "@playwright/test";

// No test here reaches FormSubmit: the browser tests mock /api/contact, and
// the API tests only send requests the route rejects (or the honeypot
// swallows) before it forwards anything.

const message = {
  name: "Ana Souza",
  email: "ana@empresa.com",
  subject: "Vaga de desenvolvimento",
  message: "Olá, gostaria de conversar sobre uma vaga.",
};

async function fillForm(page: Page) {
  await page.getByLabel("Nome").fill(message.name);
  await page.getByLabel("E-mail", { exact: true }).fill(message.email);
  await page.getByLabel("Assunto").fill(message.subject);
  await page.getByLabel("Mensagem", { exact: true }).fill(message.message);
}

test.describe("contact form", () => {
  test("validates in the browser before sending", async ({ page }) => {
    let posted = false;
    await page.route("**/api/contact", (route) => {
      posted = true;
      return route.abort();
    });
    await page.goto("/pt/contact");
    await page.getByRole("button", { name: "Enviar mensagem" }).click();

    await expect(page.getByLabel("Nome")).toBeFocused();
    await expect(page.getByLabel("Nome")).toHaveAttribute("aria-invalid", "true");
    await expect(page.getByText("Informe seu nome, com pelo menos 2 caracteres.")).toBeVisible();
    await expect(page.getByText("Informe um e-mail válido, como nome@empresa.com.")).toBeVisible();
    expect(posted).toBe(false);
  });

  test("shows success and clears the form", async ({ page }) => {
    let body: unknown;
    await page.route("**/api/contact", async (route) => {
      body = route.request().postDataJSON();
      await route.fulfill({ json: { ok: true } });
    });
    await page.goto("/pt/contact");
    await fillForm(page);
    await page.getByRole("button", { name: "Enviar mensagem" }).click();

    await expect(page.getByRole("status")).toHaveText("Mensagem enviada. Obrigado pelo contato.");
    await expect(page.getByLabel("Nome")).toHaveValue("");
    expect(body).toMatchObject(message);
  });

  test("never claims success when delivery fails", async ({ page }) => {
    await page.route("**/api/contact", (route) =>
      route.fulfill({ status: 502, json: { ok: false, error: "delivery_failed" } }),
    );
    await page.goto("/pt/contact");
    await fillForm(page);
    await page.getByRole("button", { name: "Enviar mensagem" }).click();

    const status = page.getByRole("status");
    await expect(status).toContainText("A mensagem não foi enviada");
    await expect(status).toContainText("henriquepella34@gmail.com");
    await expect(page.getByLabel("Nome")).toHaveValue(message.name);
  });

  test("shows the server's field errors", async ({ page }) => {
    await page.route("**/api/contact", (route) =>
      route.fulfill({
        status: 422,
        json: { ok: false, error: "validation", fields: { message: "tooLong" } },
      }),
    );
    await page.goto("/pt/contact");
    await fillForm(page);
    await page.getByRole("button", { name: "Enviar mensagem" }).click();
    await expect(page.getByText("Este campo passou do limite de caracteres.")).toBeVisible();
    await expect(page.getByLabel("Mensagem", { exact: true })).toHaveAttribute("aria-invalid", "true");
  });
});

test.describe("contact API", () => {
  // A distinct client IP per test keeps the in-memory rate limiter from
  // leaking between tests and between runs against a reused server.
  const ip = () => `test-client-${crypto.randomUUID()}`;

  test("rejects invalid input with per-field errors", async ({ request }) => {
    const res = await request.post("/api/contact", {
      data: { name: "", email: "x", subject: "", message: "" },
      headers: { "x-forwarded-for": ip() },
    });
    expect(res.status()).toBe(422);
    expect(await res.json()).toEqual({
      ok: false,
      error: "validation",
      fields: { name: "invalid", email: "invalid", subject: "invalid", message: "invalid" },
    });
  });

  test("rejects malformed bodies", async ({ request }) => {
    for (const data of ["not json", "[1,2]", "null"]) {
      const res = await request.post("/api/contact", {
        data,
        headers: { "content-type": "application/json", "x-forwarded-for": ip() },
      });
      expect(res.status(), data).toBe(400);
    }
  });

  test("rejects cross-site and opaque origins", async ({ request }) => {
    for (const origin of ["https://evil.example", "null"]) {
      const res = await request.post("/api/contact", {
        data: message,
        headers: { origin, "x-forwarded-for": ip() },
      });
      expect(res.status(), origin).toBe(403);
    }
  });

  test("answers bots that fill the honeypot without forwarding", async ({ request }) => {
    const res = await request.post("/api/contact", {
      data: { ...message, website: "https://spam.example" },
      headers: { "x-forwarded-for": ip() },
    });
    expect(res.status()).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
  });

  test("rate-limits a client after five requests", async ({ request }) => {
    const client = ip();
    const statuses: number[] = [];
    for (let i = 0; i < 6; i++) {
      const res = await request.post("/api/contact", {
        data: { name: "" },
        headers: { "x-forwarded-for": client },
      });
      statuses.push(res.status());
    }
    expect(statuses).toEqual([422, 422, 422, 422, 422, 429]);
  });
});
