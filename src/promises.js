import { API } from './config.js';

export function fetchJSON(url) {
    return fetch(url).then((response) => {
        if (!response.ok) {
            throw new Error(`Помилка HTTP: ${response.status} ${response.statusText}`);
        }
        return response.json();
    });
}

export function formatUsers(users) {
    return users.map((user) => `№${user.id} | ${user.name} | ${user.email} | м. ${user.address.city}`);
}

export function countUsers(users) {
    return `Загальна кількість користувачів: ${users.length}`;
}

export function runPromisesDemo(log = console.log) {
    return fetchJSON(API.USERS)
        .then((users) => {
            log('=== Список користувачів ===');
            formatUsers(users).forEach(log);
            return users;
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

if (typeof process !== 'undefined' && import.meta.url === `file://${process.argv[1]}`) {
    runPromisesDemo();
}
