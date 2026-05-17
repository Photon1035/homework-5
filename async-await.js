// async-await.js
// Та сама логіка, що й у promises.js, але через async/await

import { API } from './config.js';

/**
 * Надсилає GET-запит і повертає розпарсений JSON.
 */
export async function fetchJSON(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Помилка HTTP: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

/**
 * Перевикористовує JSON: форматує список користувачів.
 */
export function formatUsers(users) {
  return users.map(
    (u) => `№${u.id} | ${u.name} | ${u.email} | м. ${u.address.city}`
  );
}

/**
 * Перевикористовує JSON: підраховує кількість.
 */
export function countUsers(users) {
  return `Загальна кількість користувачів: ${users.length}`;
}

/**
 * Головна асинхронна функція з try/catch.
 * @param {(line: string) => void} log
 */
export async function runAsyncDemo(log = console.log) {
  try {
    const users = await fetchJSON(API.USERS);

    log('=== Список користувачів (async/await) ===');
    formatUsers(users).forEach(log);
    log('');
    log(countUsers(users));
  } catch (error) {
    log(`Сталася помилка: ${error.message}`);
    throw error;
  }
}

// Запуск напряму через Node
if (
  typeof process !== 'undefined' &&
  import.meta.url === `file://${process.argv[1]}`
) {
  runAsyncDemo();
}
