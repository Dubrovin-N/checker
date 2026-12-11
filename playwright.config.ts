import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0, // 1 повтор при случайном сбое сети в CI
  workers: process.env.CI ? 1 : undefined,
  reporter: "html",

  use: {
    // Эмуляция пользователя из Германии
    locale: "de-DE",
    timezoneId: "Europe/Berlin",
    viewport: { width: 1280, height: 800 },

    // Сохранять скриншот и трейс только если тест упал
    screenshot: "only-on-failure",
    trace: "on-first-retry",
  },

  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        // Переопределяем viewport из пресета Desktop Chrome на 1280x800
        viewport: { width: 1280, height: 800 },
      },
    },
  ],
});
