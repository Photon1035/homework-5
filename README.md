# JS Promises Project

Навчальний веб-проєкт на Vite, що демонструє три підходи до асинхронної роботи з мережею в JavaScript: Promises (`then/catch`), `async/await` і fallback-логіку через `try/catch` із власною помилкою.

## Можливості

- Веб-інтерфейс із трьома картками — по одній на кожен підхід.
- Кожна картка має кнопку запуску, статус-рядок (loading / success / error) та поле виводу з результатами та помірюваним часом виконання.
- Модулі написано так, що їх можна запускати як у браузері (через Vite), так і напряму через Node.js 18+.
- Налаштовано ESLint (flat config) та `.gitignore`.

## Структура

```
js-promises-project/
├── index.html              # точка входу Vite
├── package.json
├── vite.config.js
├── eslint.config.js
├── .gitignore
├── README.md
└── src/
    ├── main.js             # підключає модулі до UI
    ├── modules/
    │   ├── config.js       # URL-и API
    │   ├── promises.js     # підхід через then()
    │   ├── async-await.js  # підхід через async/await
    │   └── try-catch.js    # fallback + кастомна помилка
    └── styles/
        └── main.css
```

## Встановлення та запуск

Потрібен Node.js 18+ (для вбудованого `fetch`).

```bash
npm install
npm run dev          # відкриє http://localhost:5173
```

Білд для продакшну:

```bash
npm run build
npm run preview
```

Лінтер:

```bash
npm run lint
```

### Запуск модулів напряму через Node

```bash
npm run node:promises
npm run node:async
npm run node:try-catch
```

## Що демонструє кожен модуль

**`promises.js`** — функція `fetchJSON()` повертає Promise від `fetch`. Через ланцюжок `.then()` отриманий JSON послідовно потрапляє у `formatUsers()` і `countUsers()`, які його перевикористовують. Помилки ловить `.catch()`.

**`async-await.js`** — той самий результат, але `fetchJSON` оголошена як `async`, а виклики обгорнуто у `try/catch` всередині `runAsyncDemo()`.

**`try-catch.js`** — вкладені `try/catch`. Спершу запит на неіснуючий ресурс — він кине помилку. У `catch` пробуємо резервний `jsonplaceholder.typicode.com/users`. Якщо й там сервер відповість 4xx/5xx — кидаємо власну `AllSourcesFailedError` із обома повідомленнями. Зовнішній обробник ловить її та виводить як критичну.

## API

[JSONPlaceholder](https://jsonplaceholder.typicode.com/users) — безкоштовний тестовий REST API.
