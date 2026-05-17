// try-catch.js
// Запит на неіснуючий сервіс → fallback на робочий → власна помилка при невдачі

import { API } from './config.js';

/**
 * Кастомний клас помилки для випадків, коли всі джерела відмовили.
 */
export class AllSourcesFailedError extends Error {
  constructor(primaryMessage, fallbackMessage) {
    super(
      `Обидва ресурси недоступні. ` +
        `Основний: "${primaryMessage}". Резервний: "${fallbackMessage}".`
    );
    this.name = 'AllSourcesFailedError';
  }
}

/**
 * Універсальна функція запиту JSON з перевіркою response.ok.
 */
export async function fetchJSON(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Хибна відповідь сервера: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

/**
 * Спочатку пробує primaryUrl, при помилці — fallbackUrl.
 * Якщо й fallback падає — кидає AllSourcesFailedError.
 */
export async function loadWithFallback(primaryUrl, fallbackUrl, log = console.log) {
  try {
    log(`Пробую основний ресурс: ${primaryUrl}`);
    return await fetchJSON(primaryUrl);
  } catch (primaryError) {
    log(`Основний недоступний: ${primaryError.message}`);
    log(`Перемикаюся на резервний: ${fallbackUrl}`);

    try {
      return await fetchJSON(fallbackUrl);
    } catch (fallbackError) {
      throw new AllSourcesFailedError(
        primaryError.message,
        fallbackError.message
      );
    }
  }
}

/**
 * Демо: запит → fallback → результат / власна помилка.
 */
export async function runTryCatchDemo(log = console.log) {
  try {
    const users = await loadWithFallback(API.BROKEN, API.USERS, log);

    log('');
    log('=== Дані успішно отримано з резервного ресурсу ===');
    log(`Усього записів: ${users.length}`);
    log(`Перший користувач: ${users[0].name}`);
  } catch (error) {
    log('');
    log(`Критична помилка [${error.name}]: ${error.message}`);
    throw error;
  }
}

// Запуск напряму через Node
if (
  typeof process !== 'undefined' &&
  import.meta.url === `file://${process.argv[1]}`
) {
  runTryCatchDemo();
}
