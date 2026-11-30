# Bose — лабораторна робота №10

Адаптивна промосторінка Bose, створена за макетом у Figma. Проєкт використовує Vite, шаблони Pug і SCSS.

## Посилання

- [Макет у Figma](https://www.figma.com/design/xIVUXiPZ3hdpEFiIC0qbTL/BOSE-New-Version?node-id=6703-88&p=f&t=zRpDRvg9t2P45yPX-0)
- [Опублікований сайт на GitHub Pages](https://blotosss.github.io/landing-bose/)

## Встановлення та команди

Потрібен Node.js і npm. У корені проєкту виконай:

```bash
npm install
npm run dev
npm run build
npm run preview
npm run lint
npm run format
npm run images
```

`npm run dev` запускає локальний сервер розробки. `npm run build` збирає сайт у `dist/`, а `npm run preview` показує production-збірку локально. `npm run lint` перевіряє SCSS через Stylelint і форматування через Prettier. `npm run format` форматує файли. `npm run images` генерує адаптивні формати зображень.

## Структура сторінки та БЕМ-блоки

Сторінка зібрана у `src/pages/index.pug`: вона підключає шапку, секції основного вмісту та підвал. Pug-компоненти зберігаються в `src/components/`, дані сторінки — у `src/data/bose.pug`.

| БЕМ-блок                       | Призначення                                |
| ------------------------------ | ------------------------------------------ |
| `site-header`                  | Шапка сторінки та навігація                |
| `site-nav`                     | Навігаційні посилання                      |
| `site-actions`                 | Дії в шапці: пошук і кошик                 |
| `hero`                         | Головний банер із заголовком і зображенням |
| `recommended`                  | Рекомендовані товари                       |
| `product-card`                 | Картка товару з фото, описом і ціною       |
| `categories`                   | Секція категорій товарів                   |
| `category-card`                | Картка категорії                           |
| `benefits`                     | Переваги та сервісна інформація            |
| `benefit-card`                 | Окрема перевага                            |
| `contact`                      | Контактна секція                           |
| `footer-visual`, `site-footer` | Ілюстративний банер і підвал               |

Елементи позначені подвійним підкресленням, наприклад `product-card__title`, а модифікатори — подвійним дефісом, наприклад `button--dark`.

## Архітектура стилів

Точка входу SCSS — `src/styles/main.scss`. Порядок шарів оголошено у reset-файлі; він визначає пріоритет стилів у каскаді:

```scss
@layer reset, base, layout, components, utilities;
```

| Шар          | Призначення                                  | Файли                               |
| ------------ | -------------------------------------------- | ----------------------------------- |
| `reset`      | Нормалізація стилів браузера                 | `src/styles/reset/`                 |
| `base`       | Базова типографіка та стилі документа        | `src/styles/base/`                  |
| `layout`     | Контейнер і сітка сторінки                   | `src/styles/layout/`                |
| `components` | Стилі секцій і компонентів Bose              | `src/styles/components/_store.scss` |
| `utilities`  | Допоміжні класи, зокрема приховування тексту | `src/styles/utilities/`             |

Значення кольорів, типографіки, відступів, брейкпоінтів і колонок зібрані у SCSS-токенах в `src/styles/abstracts/`.

## Адаптивна сітка

Сітка змінюється відповідно до контрольних ширин макета: 2 колонки на мобільному, 6 на планшеті та 12 на широкому екрані. Брейкпоінти задані в `src/styles/abstracts/_variables.scss`.

| Контрольна ширина | Кількість колонок | Відступ між колонками | Бічне поле |
| ----------------- | ----------------: | --------------------: | ---------: |
| 320 px, мобільний |                 2 |                 20 px |      20 px |
| 744 px, планшет   |                 6 |                 24 px |      72 px |
| 1260 px, десктоп  |                12 |                 24 px |     120 px |

## Скріншоти та перевірки

### Pixel Perfect та адаптивні контрольні ширини

Скріншоти сторінки для мобільного, планшетного та десктопного макетів:

| Мобільний — 320 px                                  | Планшет — 744 px                                    | Десктоп — 1260 px                                     |
| --------------------------------------------------- | --------------------------------------------------- | ----------------------------------------------------- |
| ![Сторінка на ширині 320 px](docs/images/320px.png) | ![Сторінка на ширині 744 px](docs/images/744px.png) | ![Сторінка на ширині 1260 px](docs/images/1260px.png) |

### W3C Validator

[Перевірити опубліковану сторінку у W3C Nu Html Checker](https://validator.w3.org/nu/?doc=https%3A%2F%2Fblotosss.github.io%2Flanding-bose%2F%3Fcheck%3Dbab00ef&out=html). Після публікації виправлення валідатор показав **0 помилок і попереджень**.

![Скріншот W3C Nu Html Checker: немає помилок і попереджень](docs/images/w3c-validator.png)

### PageSpeed Insights

[Відкрити звіт PageSpeed Insights для мобільної версії](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fblotosss.github.io%2Flanding-bose%2F&form_factor=mobile). На знімку від 30 листопада 2026 року оцінки Lighthouse такі: продуктивність — **95**, доступність — **95**, найкращі практики — **100**, SEO — **100**. Оцінки можуть змінюватися між запусками.

![Скріншот PageSpeed Insights із мобільними оцінками](docs/images/pagespeed.png)

## Публікація

GitHub Actions збирає проєкт після push у `main` і публікує вміст `dist/` у корінь гілки `gh-pages`. Для GitHub Pages базовий шлях задано у `vite.config.js` як `/landing-bose/`.
