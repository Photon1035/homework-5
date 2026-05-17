// main.js — підключає модулі до інтерфейсу

import { runPromisesDemo } from './modules/promises.js';
import { runAsyncDemo } from './modules/async-await.js';
import { runTryCatchDemo } from './modules/try-catch.js';

/**
 * Створює logger, що пише результат у відповідний <pre>.
 */
function createUILogger(sectionKey) {
  const output = document.querySelector(`[data-output="${sectionKey}"]`);
  output.textContent = '';
  return (line) => {
    output.textContent += line + '\n';
    output.scrollTop = output.scrollHeight;
  };
}

/**
 * Оновлює статус-рядок (loading / success / error).
 */
function setStatus(sectionKey, state, text) {
  const status = document.querySelector(`[data-status="${sectionKey}"]`);
  status.dataset.state = state;
  status.textContent = text;
}

/**
 * Обгортка: блокує кнопку, показує статуси, виводить помилки.
 */
async function runDemo(sectionKey, button, demoFn) {
  button.disabled = true;
  setStatus(sectionKey, 'loading', 'Завантаження…');

  const log = createUILogger(sectionKey);
  const startedAt = performance.now();

  try {
    await demoFn(log);
    const ms = Math.round(performance.now() - startedAt);
    setStatus(sectionKey, 'success', `Готово за ${ms} мс`);
  } catch {
    // помилка вже виведена в логи модулем
    setStatus(sectionKey, 'error', 'Завершено з помилкою');
  } finally {
    button.disabled = false;
  }
}

// Прив'язка кнопок до демо-функцій
const handlers = {
  'run-promises': { key: 'promises', fn: runPromisesDemo },
  'run-async': { key: 'async', fn: runAsyncDemo },
  'run-try-catch': { key: 'try-catch', fn: runTryCatchDemo },
};

document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (!button) return;

  const config = handlers[button.dataset.action];
  if (config) runDemo(config.key, button, config.fn);
});
