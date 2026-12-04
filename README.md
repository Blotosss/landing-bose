# landing-bose

Лабораторна робота №10 — адаптивний лендінг за макетом Figma.

- **Варіант:** 3 — Bose (сторінка `v2 Bose`), методологія **BEM + `@layer`**
- **Макет:** [Figma — BOSE New Version](https://www.figma.com/design/xIVUXiPZ3hdpEFiIC0qbTL/BOSE-New-Version?node-id=6703-88)
- **Демо:** [blotosss.github.io/landing-bose](https://blotosss.github.io/landing-bose/)

Стек: Vite + Pug (vituum) + SCSS, PostCSS (Autoprefixer + Browserslist), sharp для
зображень, Prettier, Stylelint, husky + lint-staged. Без JavaScript: у `dist/index.html`
немає жодного скрипта, меню працює на `<input type="checkbox">`.

## Команди

```bash
npm install        # залежності
npm run dev        # dev-сервер Vite
npm run build      # збірка в dist/
npm run preview    # перегляд зібраної сторінки
npm run lint       # Stylelint + prettier --check
npm run format     # Prettier --write
npm run images     # raw-images/ -> public/images/ (AVIF + WebP + JPG, кілька ширин)
```

## Ресурси з макета

- Фото експортовані з Figma у розмірі 2x: hero окремо для кожної ширини (art direction),
  кадри категорій — широкий, вузький і квадратний для мобільного. Скрипт
  `scripts/generate-images.js` робить з них AVIF / WebP / JPG у ширинах 1x і 2x.
- Логотип у макеті вставлено растром, тому його векторизовано в SVG; іконки (телефон,
  бургер, закрити) і «звукова хвиля» — SVG з макета, інлайн через Pug-міксини
  (`src/mixins/icon.pug`), колір через `currentColor`.
- Бургер-hover — це не окремий файл, а стан тієї ж іконки: верхня й нижня лінії
  коротшають через `stroke-dasharray`.
- Шрифт — Inter (400, 700, 800 italic) з Google Fonts, `display=swap`, `preconnect`.

## Декомпозиція на BEM-блоки

```
page                          body; зовнішні відступи секцій через мікси page__section
├── header                    шапка поверх hero
│   ├── logo
│   ├── phone-link            іконка телефону, номер з'являється на hover
│   ├── burger                бургер / закрити (стан checkbox)
│   └── menu                  повноекранне меню-оверлей
├── hero                      фото (art direction), sound-wave, h1
├── recommended               секція «Recommended»
│   ├── section-title
│   └── product-card ×3       recommended__item + product-card (мікс)
├── categories                секція «Browse Bose products by category»
│   ├── section-title
│   ├── category ×3           широке + вузьке фото, модифікатор category--reversed
│   └── button                categories__more + button (мікс)
├── benefits                  «Why buy direct from Bose»: список + абзац
│   └── section-title--start
├── contacts                  «Contact us»
│   ├── section-title
│   ├── contact-form          форма; поля — блок field (field--textarea), кнопка — button
│   └── contact-info          телефон (tel:), email (mailto:), адреса
└── footer                    повноширинний нижній банер
```

Однакові на вигляд елементи — один блок з модифікаторами: `section-title` /
`section-title--start`, `field` / `field--textarea`, `category` / `category--reversed`,
`grid` / `grid--sub` / `grid--debug`.

## Архітектура стилів (BEM + `@layer`)

```
src/styles/
├── abstracts/    _variables.scss (токени), _mixins.scss (mq, typography, focus-ring…) — CSS не генерують
├── layers/       _index.scss — порядок шарів, оголошений один раз
├── reset/        @layer reset       — box-sizing, обнулення відступів, списки
├── base/         @layer base        — :root (custom properties), html, body, a, :focus-visible
├── layout/       @layer layout      — .container, .grid
├── components/   @layer components  — BEM-блоки, один блок = один partial
├── utilities/    @layer utilities   — .visually-hidden
└── main.scss
```

```scss
// layers/_index.scss
@layer reset, base, layout, components, utilities;

// main.scss
@use 'layers'; // Sass не дозволяє CSS-правила перед @use, тому порядок шарів — першим partial
@use 'reset';
@use 'base';
@use 'layout';
@use 'components';
@use 'utilities';
```

- Кожен partial обгортає свої правила у відповідний `@layer`, стилів поза шарами немає.
- Пріоритет визначає **порядок шарів, а не специфічність**: наприклад, `.visually-hidden`
  (один клас, шар `utilities`) перемагає `.header__toggle` чи будь-яке правило з
  `components`, навіть складніше за специфічністю. Тому `!important` не потрібен ніде.
- Іменування — BEM (`block__element--modifier`), Stylelint перевіряє
  `selector-class-pattern`, забороняє id, `!important`, тегові селектори в `layout/` і
  `components/` і вкладеність понад 3 рівні.
- Блок не задає собі зовнішніх відступів і позиції — це робить батьківський блок через
  мікс (`class="recommended page__section"`, `class="categories__more button"`).
- Медіазапити лише через міксин `mq()`, mobile first: `tablet` 744px, `desktop` 1260px.
- `@layer`, `subgrid`, `:has()` і `:user-invalid` підтримуються всіма браузерами з
  `.browserslistrc` (`npx browserslist`, Can I use).

## Модульна сітка

| Ширина фрейму | Колонки | Колонка | Gutter | Margin |
| ------------- | ------- | ------- | ------ | ------ |
| 320           | 2       | 130px   | 20px   | 20px   |
| 744           | 6       | 80px    | 24px   | 72px   |
| 1260 (max)    | 12      | 63px    | 24px   | 120px  |

Параметри лежать у мапі `$grid` і виводяться в `:root` як `--grid-columns`,
`--grid-gutter`, `--grid-margin`, що змінюються в медіазапитах. `.container` обмежує
ширину 1260px і дає поля, `.grid` — `repeat(var(--grid-columns), minmax(0, 1fr))` з
gutter. Вкладені списки (`.grid--sub`) беруть колонки батька через `subgrid`.

Елементи стоять по колонках: заголовки секцій — 2 / 4 (з 2-ї) / 6 (з 4-ї) колонок,
картки Recommended — на всю ширину / 4 по центру / 4 + 4 + 4, категорії — 1 + 1 /
4 + 2 / 8 + 4 (у `--reversed` навпаки), «Why buy direct» і контакти — 3 + 3 / 5 + 5.
Hero й нижній банер виходять за сітку на всю ширину. Для звірки є `.grid--debug`, що
підсвічує колонки через `repeating-linear-gradient`.

## Стани й доступність

- Header hover: номер телефону біля іконки, бургер змінює вигляд; меню відкривається й
  закривається без JS у всіх ширинах, бургер стає «закрити».
- Кнопка: default / hover / pressed (`:active`); поля: default / hover / `:focus-visible` /
  заповнене / `:user-invalid`.
- `:focus-visible` для всіх інтерактивних елементів (темне кільце в стилі кнопки),
  чекбокс меню доступний з клавіатури (Tab + Space), іконки-кнопки мають `aria-label`.
- Форма: приховані `label`, правильні `type`, `name`, `autocomplete`, `required`.

## Pixel perfect

Накладання сторінки (50%) на рендер фреймів Figma у ширинах 320, 744, 1260. Відхилення
позицій блоків — до 1–3px; кнопка «Send» у макеті намальована у стані hover (з курсором).

| 320                                 | 744                                 | 1260                                  |
| ----------------------------------- | ----------------------------------- | ------------------------------------- |
| ![320](docs/images/overlay-320.jpg) | ![744](docs/images/overlay-744.jpg) | ![1260](docs/images/overlay-1260.jpg) |

## Якість

### W3C Validator

[Перевірка опублікованої сторінки](https://validator.w3.org/nu/?doc=https%3A%2F%2Fblotosss.github.io%2Flanding-bose%2F):
**0 помилок і 0 попереджень**.

![W3C Validator](docs/images/w3c-validator.png)

### PageSpeed Insights

[Звіт](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fblotosss.github.io%2Flanding-bose%2F)
для опублікованої сторінки, усі показники в зеленій зоні:

| Пристрій | Performance | Accessibility | Best Practices | SEO |
| -------- | ----------- | ------------- | -------------- | --- |
| Mobile   | 96          | 96            | 100            | 100 |
| Desktop  | 100         | 96            | 100            | 100 |

Accessibility знижує лише контраст сірих підписів «Phone / Email / Address» — колір
`#9fadc2` узятий з макета, тому залишений без змін.

![PageSpeed Insights — Mobile](docs/images/pagespeed-mobile.png)

![PageSpeed Insights — Desktop](docs/images/pagespeed-desktop.png)
