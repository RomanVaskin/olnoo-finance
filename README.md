# OLNOO Finance

Публичный сайт финансовых решений для бизнеса и частного капитала — olnoofin.ru.

## Этап 1 — frontend MVP

Next.js App Router, React, TypeScript, Tailwind CSS, локальные фото и шрифт Inter. Одна адаптивная главная страница на русском языке.

```bash
npm ci
npm run dev
```

Откройте `http://localhost:3000`. Node.js >= 20.9. Проверки:

```bash
npm run typecheck
npm run lint
npm run build
```

- [Техническое задание](docs/TECHNICAL-SPEC.md)
- [Макет desktop](docs/design/desktop.png)
- [Макет mobile](docs/design/mobile.png)
- [Источники изображений и шрифтов](docs/ASSETS.md)
- [Утверждённый логотип ØLNOO](public/brand/olnoo-logo.svg)

Формы отправки, CRM, контактные данные, отдельные статьи и production не подключены. Аналитические материалы показаны как темы в подготовке. Не хранить секреты, персональные данные и внутренние материалы в публичном репозитории. Production изменяется только через отдельный согласованный этап.

[Результаты проверок и скриншоты](docs/TESTS.md).

## Публикация и CI

[Инструкция GitHub PR / VDS](docs/DEPLOYMENT.md). `npm run build` сохраняет статический сайт в `out/`; для локальной проверки можно использовать `python3 -m http.server 3000 --directory out`.

## Technical SEO

`app/sitemap.ts` и `app/robots.ts` генерируют `out/sitemap.xml` и `out/robots.txt` при статической сборке. Канонический origin — `https://olnoofin.ru`. Сейчас sitemap включает единственную опубликованную страницу `/`: публичная навигация содержит якоря, которые не являются отдельными URL. Генератор использует существующую публичную навигацию и проверяет наличие статического маршрута. При расширении сайта включать в источник sitemap только опубликованные canonical indexable страницы, исключать технические и noindex-маршруты; для отдельных динамических страниц использовать данные публикаций.
