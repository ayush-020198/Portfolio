import { contours } from './terrain.ts';

const homeTitle = document.title;
const skip = document.querySelector<HTMLAnchorElement>('.skip')!;
function updatePageInfo() {
  const target = document.getElementById(location.hash.slice(1));
  const study = target?.matches('article.study') ? target : null;
  skip.hash = study?.id ?? 'main';
  document.title = study ? `${study.querySelector('h1')!.textContent} | Ayush Shrivastava` : homeTitle;
}
window.addEventListener('hashchange', updatePageInfo);
updatePageInfo();

const root = document.documentElement;
const theme = document.querySelector<HTMLButtonElement>('#theme')!;
theme.hidden = false;
theme.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
theme.addEventListener('click', () => {
  const dark = root.dataset.theme !== 'dark';
  root.dataset.theme = dark ? 'dark' : 'light';
  theme.setAttribute('aria-pressed', String(dark));
  try {
    localStorage.setItem('darkMode', String(dark));
  } catch (error) {
    console.warn('Theme changed for this page only. Storage is unavailable.', error);
  }
});

const slider = document.querySelector<HTMLInputElement>('#elevation')!;
const value = document.querySelector<HTMLOutputElement>('figcaption output')!;
const paths = document.querySelectorAll('#contours path');
document.querySelector('figcaption')!.hidden = false;
slider.addEventListener('input', () => {
  const lines = contours(slider.valueAsNumber);
  paths.forEach((path, i) => path.setAttribute('d', lines[i]));
  value.value = `${slider.value}%`;
});

const print = document.querySelector<HTMLButtonElement>('#print')!;
print.hidden = false;
print.addEventListener('click', () => window.print());

const form = document.querySelector('form')!;
const submit = form.querySelector('button')!;
const status = form.querySelector<HTMLElement>('[role=status]')!;
form.addEventListener('submit', async event => {
  event.preventDefault();
  if (submit.disabled) return;
  const message = new FormData(form);
  const fields = form.querySelectorAll('input, textarea');
  fields.forEach(field => field.setAttribute('readonly', ''));
  submit.disabled = true;
  status.textContent = 'Sending…';
  try {
    const response = await fetch(form.action, {
      method: form.method,
      body: message,
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) throw new Error(`Form service returned ${response.status}`);
    form.reset();
    status.textContent = 'Message sent. Thank you!';
  } catch (error) {
    console.error('Contact submission failed.', error);
    status.textContent = 'Could not send. Your message is still here. Try again or email me directly.';
  } finally {
    submit.disabled = false;
    fields.forEach(field => field.removeAttribute('readonly'));
  }
});
