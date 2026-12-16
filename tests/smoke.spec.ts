import { expect, test, type Page } from '@playwright/test';

const pages = [
  { path: '/', h1: 'Dilbeck & Sons' },
  { path: '/gallery/', h1: 'Project Gallery' },
  { path: '/contact/', h1: 'Contact Us' },
  { path: '/privacy/', h1: 'Privacy Policy' },
  { path: '/terms/', h1: 'Terms of Service' },
];

/** Opens a page and records everything that should never happen on a healthy page. */
async function open(page: Page, path: string) {
  const problems: string[] = [];
  const origin = 'http://127.0.0.1:4318';
  page.on('pageerror', error => problems.push(`pageerror: ${error.message}`));
  page.on('console', message => {
    if (message.type() === 'error') problems.push(`console.error: ${message.text()}`);
  });
  page.on('requestfailed', request =>
    problems.push(`request failed: ${request.url()} ${request.failure()?.errorText}`)
  );
  page.on('response', response => {
    if (response.status() >= 400) problems.push(`HTTP ${response.status()}: ${response.url()}`);
    if (!response.url().startsWith(origin)) problems.push(`left origin: ${response.url()}`);
  });
  const response = await page.goto(path, { waitUntil: 'load' });
  await page.waitForLoadState('networkidle');
  return { response, problems };
}

for (const { path, h1 } of pages) {
  test(`${path} renders cleanly`, async ({ page }) => {
    const { response, problems } = await open(page, path);
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1').first()).toContainText(h1);

    // Every image on the page decoded.
    const broken = await page.evaluate(() =>
      [...document.images]
        .filter(img => img.complete && img.naturalWidth === 0)
        .map(img => img.currentSrc || img.src)
    );
    expect(broken, 'broken images').toEqual([]);

    // Nothing was requested from another origin and nothing failed or logged an error.
    expect(problems).toEqual([]);
  });
}

test('PrimeIcons resolve to glyphs', async ({ page }) => {
  await open(page, '/');
  await page.waitForFunction(() => document.fonts.status === 'loaded');
  const missing = await page.evaluate(() => {
    const icons = [...document.querySelectorAll<HTMLElement>('[class*="pi-"]')];
    return icons
      .filter(el => {
        const content = getComputedStyle(el, '::before').content;
        return !content || content === 'none' || content === 'normal';
      })
      .map(el => el.className);
  });
  expect(missing).toEqual([]);
});

test('an unknown URL gets the 404 page with status 404', async ({ page }) => {
  const response = await page.goto('/no-such-page/');
  expect(response?.status()).toBe(404);
  await expect(page.locator('h1').first()).toContainText('404');
});

test('the crane menu opens and lists every page', async ({ page }) => {
  await open(page, '/');
  await page.getByLabel('Menu').click();
  const nav = page.getByRole('complementary').or(page.locator('.p-sidebar'));
  await expect(nav.first()).toBeVisible();
  for (const label of ['Home', 'Gallery', 'Contact']) {
    await expect(nav.first().getByRole('button', { name: new RegExp(label, 'i') })).toBeVisible();
  }
});

test('a gallery project opens in a dialog', async ({ page }) => {
  await open(page, '/gallery/');
  await page.getByRole('button', { name: 'View Details' }).first().click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
});

test('the exported pages never reference an asset host other than the serving origin', async ({
  page,
}) => {
  const { problems } = await open(page, '/');
  // Canonical and og: URLs are metadata and may name the public site; loaded resources may not.
  const foreign = await page.evaluate(() =>
    [
      ...document.querySelectorAll<HTMLElement>(
        'script[src], link[rel~="stylesheet"], link[rel~="preload"], link[rel~="icon"], img[src]'
      ),
    ]
      .map(el => el.getAttribute('src') ?? el.getAttribute('href') ?? '')
      .filter(url => /^(https?:)?\/\//.test(url) && new URL(url, location.href).origin !== location.origin)
  );
  expect(foreign).toEqual([]);
  expect(problems.filter(p => p.startsWith('left origin'))).toEqual([]);
});
