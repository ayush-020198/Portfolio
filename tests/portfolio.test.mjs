import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { chromium } from 'playwright-core';

const url = process.env.PORTFOLIO_URL || new URL('../build/index.html', import.meta.url).href;
let browser;

before(async () => {
  browser = await chromium.launch({
    channel: process.env.BROWSER_CHANNEL || (process.platform === 'win32' ? 'msedge' : 'chrome'),
  });
});
after(async () => browser?.close());

async function visit(t, options = {}) {
  const page = await browser.newPage(options);
  t.after(() => page.close());
  page.setDefaultTimeout(3000);
  await page.goto(url);
  return page;
}

test('without JavaScript, identity, work and contact are available immediately', async t => {
  const page = await visit(t, { javaScriptEnabled: false });
  assert.equal(await page.locator('h1').first().textContent(), 'Ayush Shrivastava');
  assert.match(await page.locator('main').innerText(), /Microsoft/);
  assert.ok(await page.locator('a[href^="mailto:"]').first().isVisible());
  for (const id of ['about', 'skills', 'projects', 'contact', 'more']) {
    assert.ok(await page.locator(`#${id}`).isVisible(), `Legacy bookmark #${id}`);
  }
  const work = page.locator('#projects');
  for (const name of ['TenderLens', 'Mailsify', 'Price']) {
    const link = work.getByRole('link', { name: new RegExp(name, 'i') }).first();
    await link.focus();
    await page.keyboard.press('Enter');
    assert.ok(await page.locator('article:target').isVisible(), name);
    await page.getByRole('link', { name: 'Back to projects' }).click();
  }
});

test('narrow screens have a stable layout and the amendment updates only the right terms', async t => {
  const page = await visit(t, {
    viewport: { width: 360, height: 780 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce',
  });
  const fits = () => page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);
  assert.ok(await fits(), 'No side-scrolling');
  await page.getByRole('link', { name: 'Lab', exact: true }).tap();
  const lab = page.locator('#lab');
  const original = await lab.innerText();
  assert.match(original, /20 Oct 2026/);
  assert.match(original, /21 Oct 2026/);
  const toggle = lab.getByRole('checkbox');
  await toggle.focus();
  await page.keyboard.press('Space');
  const revised = await lab.innerText();
  assert.match(revised, /27 Oct 2026/);
  assert.match(revised, /28 Oct 2026/);
  for (const text of [original, revised]) {
    assert.match(text, /10 Oct 2026/);
    assert.match(text, /50,000/);
  }
  assert.ok(await fits());
  await toggle.tap();
  assert.equal(await lab.innerText(), original);
});

test('theme works from the keyboard, persists, and respects a preview override', async t => {
  const page = await visit(t, { colorScheme: 'light' });
  const button = page.getByRole('button', { name: /dark mode/i });
  await button.focus();
  await page.keyboard.press('Enter');
  await page.reload();
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
  await page.goto(url + '?scoutTheme=light');
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
  await page.goto(url);
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
});

test('the hill height slider keeps its Flat and Peaks labels while the terrain changes', async t => {
  const page = await visit(t, { viewport: { width: 360, height: 780 } });
  const figure = page.locator('figure');
  const slider = figure.getByRole('slider', { name: /hill height/i });
  const height = () => figure.locator('#contours').evaluate(lines => lines.getBBox().height);
  const initial = await height();
  assert.match(await figure.innerText(), /^\s*flat\s*peaks\s*$/i);
  await slider.press('Home');
  assert.ok(await height() < initial, 'Home flattens the hills');
  await slider.press('End');
  assert.ok(await height() > initial, 'End raises the peaks');
  assert.match(await figure.innerText(), /^\s*flat\s*peaks\s*$/i);
});

test('a bookmarked case study keeps its title and content when skipping navigation', async t => {
  const page = await visit(t);
  const home = await page.title();
  await page.goto(url + '#tenderlens');
  await page.reload();
  assert.match(await page.title(), /TenderLens India/);
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await skip.focus();
  await page.keyboard.press('Enter');
  assert.ok(await page.locator('#tenderlens').isVisible());
  await page.getByRole('link', { name: 'Back to projects' }).click();
  await page.waitForFunction(title => document.title === title, home);
});

test('a contact error preserves the message; only a successful retry clears it', async t => {
  const page = await visit(t);
  let requests = 0;
  await page.route('https://formspree.io/**', route => route.fulfill({
    status: ++requests === 1 ? 500 : 200,
    headers: { 'access-control-allow-origin': '*' },
    body: '{}',
  }));
  const contact = page.locator('#contact');
  await contact.locator('summary').click();
  const send = contact.getByRole('button', { name: 'Send message' });
  await send.click();
  assert.equal(requests, 0);
  await contact.getByLabel('Name').fill('Test');
  await contact.getByLabel('Email').fill('test@example.org');
  const message = contact.getByLabel('Message');
  await message.fill('Hello');
  await send.click();
  await contact.getByText(/could not send/i).waitFor();
  assert.equal(await message.inputValue(), 'Hello');
  await send.click();
  await contact.getByText(/message sent/i).waitFor();
  assert.equal(await message.inputValue(), '');
  assert.equal(requests, 2);
});
