// promises.js
// Робота з Fetch API через ланцюжок then()

import { API } from './config.js';

/**
 * Надсилає GET-запит і повертає Promise з розпарсеним JSON.
 * @param {string} url
 * @returns {Promise<unknown>}
 */
export function fetchJSON(url) {
  return fetch(url).then((response) => {
    if (!response.ok) {
      throw new Error(`Помилка HTTP: ${response.status} ${response.statusText}`);
    }
    return response.json();
  });
}

/**
 * Форматує список користувачів у рядки для виводу.
 * Перевикористовує JSON, отриманий через fetchJSON().
 */
export function formatUsers(users) {
  return users.map(
    (u) => `№${u.id} | ${u.name} | ${u.email} | м. ${u.address.city}`
  );
}

/**
 * Підраховує кількість записів — ще одне перевикористання JSON.
 */
export function countUsers(users) {
  return `Загальна кількість користувачів: ${users.length}`;
}

/**
 * Збирає все разом через ланцюжок then().
 * @param {(line: string) => void} log — куди писати результат (console.log або UI).
 * @returns {Promise<void>}
 */
export function runPromisesDemo(log = console.log) {
  return fetchJSON(API.USERS)
    .then((users) => {
      log('=== Список користувачів ===');
      formatUsers(users).forEach(log);
      return users; // передаємо JSON далі по ланцюжку
    })
    .then((users) => {
      log('');
      log(countUsers(users));
    })
    .catch((error) => {
      log(`Сталася помилка: ${error.message}`);
      throw error;
    });
}

// Дозволяє запустити файл напряму через Node: `node src/modules/promises.js`
if (
  typeof process !== 'undefined' &&
  import.meta.url === `file://${process.argv[1]}`
) {
  runPromisesDemo();
}
