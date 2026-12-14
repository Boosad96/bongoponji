import { measure } from './measurement';
import { cardCanvas } from './card-canvas';
import { download, encode } from './canvas';
import type { Result } from './personal';

export function connectTool(id: string, calculate: () => Result, remember?: (date: string) => string) {
  const form = document.getElementById(id) as HTMLFormElement;
  const output = document.querySelector<HTMLOutputElement>(`output[form="${id}"]`)!;
  const panel = output.parentElement!;
  const status = panel.querySelector('small')!;
  const copy = panel.querySelector<HTMLButtonElement>('[data-copy]')!;
  const image = panel.querySelector<HTMLButtonElement>('[data-image]')!;
  const reminder = panel.querySelector<HTMLButtonElement>('[data-remind]');
  let result: Result;
  function show(value: Result) {
    result = value;
    output.textContent = value.text;
    status.textContent = '';
    image.hidden = copy.hidden = !value.card;
    if (reminder) reminder.hidden = !value.reminder;
  }
  const clear = () => show({ text: '' });
  form.addEventListener('input', clear);
  form.addEventListener('reset', () => {
    clear();
    form.querySelector('input')?.focus();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const value = calculate();
    show(value);
    if (!value.card) return;
    if (id === 'to-bengali' || id === 'to-gregorian') measure('converter_success');
    if (id === 'birthday-calculator' && document.querySelector<HTMLSelectElement>('#occasion')?.value === 'birthday') {
      measure('birthday_success');
    }
  });
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(result.text);
      status.textContent = 'ফলাফল কপি হয়েছে।';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(output);
      getSelection()?.removeAllRanges();
      getSelection()?.addRange(range);
      status.textContent = 'নির্বাচিত ফলাফল কপি করুন।';
    }
  });
  image.addEventListener('click', async () => {
    const snapshot = result;
    if (!snapshot.card) return;
    try {
      const blob = await encode(await cardCanvas(snapshot.card));
      if (snapshot === result) download(blob, 'bongoponji.png');
    } catch { status.textContent = 'ছবি তৈরি হয়নি। ফলাফল কপি করতে পারেন।'; }
  });
  reminder?.addEventListener('click', () => {
    if (result.reminder && remember) status.textContent = remember(result.reminder);
  });
  return clear;
}
