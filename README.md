# JS Promises Project

Навчальний проєкт на чистому Node.js, що демонструє три підходи до асинхронної роботи з мережею в JavaScript: Promises (`then/catch`), `async/await` і fallback-логіку через `try/catch` із власною помилкою.

## Структура

```
js-promises-project/
├── package.json
├── eslint.config.mjs
├── .prettierrc
├── .gitignore
├── README.md
└── src/
    ├── config.js        # URL-и API
    ├── promises.js      # підхід через then()
    ├── async-await.js   # підхід через async/await
    └── try-catch.js     # fallback + кастомна помилка
```

## Вимоги

Node.js 18+ (для вбудованого `fetch`).

## Встановлення

```bash
npm install
```

## Запуск демонстрацій

```bash
npm run promises
npm run async
npm run try-catch
```

## Перевірка коду

```bash
npm run lint        # перевірка ESLint
npm run lint:fix    # автовиправлення
npm run format      # форматування Prettier
```

## Що демонструє кожен модуль

`promises.js` — функція `fetchJSON()` повертає Promise від `fetch`. Через ланцюжок `.then()` отриманий JSON послідовно потрапляє у `formatUsers()` і `countUsers()`. Помилки ловить `.catch()`.

`async-await.js` — той самий результат, але `fetchJSON` оголошена як `async`, а виклики обгорнуто у `try/catch` всередині `runAsyncDemo()`.

`try-catch.js` — вкладені `try/catch`. Спершу запит на неіснуючий ресурс — він кине помилку. У `catch` пробуємо резервний `jsonplaceholder.typicode.com/users`. Якщо й там сервер відповість помилкою — кидаємо власну `AllSourcesFailedError` із обома повідомленнями.

## API

[JSONPlaceholder](https://jsonplaceholder.typicode.com/users) — безкоштовний тестовий REST API.
