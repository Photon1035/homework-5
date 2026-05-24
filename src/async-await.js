import { API } from './config.js';

export async function fetchJSON(url) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Помилка HTTP: ${response.status} ${response.statusText}`);
    }

    return response.json();
}

export function formatUsers(users) {
    return users.map((user) => `№${user.id} | ${user.name} | ${user.email} | м. ${user.address.city}`);
}

export function countUsers(users) {
    return `Загальна кількість користувачів: ${users.length}`;
}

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

if (typeof process !== 'undefined' && import.meta.url === `file://${process.argv[1]}`) {
    runAsyncDemo();
}
