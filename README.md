# Recipe Planner

Фінальний проєкт курсу (ЛР №12, варіант №4): застосунок для пошуку рецептів та планування харчування.

**Deployed version:** `https://<ваш-проєкт>.vercel.app` ← підставте посилання після деплою (див. розділ «Deployment»).

## Предметна область

Каталог рецептів із пошуком, фільтром за тегом, сортуванням і пагінацією; сторінка рецепта з автором;
обране та тижневий план харчування (client-owned дані); ролі користувачів та адміністрування рецептів.

Дані беруться з публічного API [DummyJSON](https://dummyjson.com): `/recipes`, `/users`, `/auth`.

## Запуск

```bash
nvm use                     # Node.js >= 22.22
cp .env.example .env        # VITE_API_URL=https://dummyjson.com (файл .env не комітиться)
npm install
npm run dev                 # http://localhost:5173
npm run lint
npm run build
```

## Стек

React 19, TypeScript, React Router, TanStack Query (server state), Zustand (client/UI state),
React Hook Form + Zod, SCSS + BEM.

## Архітектура: feature-first

```
src/
├── app/            точка збірки: providers, router, layout, QueryClient, setupApi
├── pages/          тонкі сторінки, що компонують features
├── features/
│   ├── recipes/    api (repository, overlay) · model · queries · hooks · schemas · components
│   ├── users/      api (repository) · hooks · components (автор рецепта)
│   ├── auth/       api · model (ролі, permissions) · store · hooks · schemas · components
│   ├── favorites/  store · hooks · components
│   ├── planner/    model · store · schemas · hooks · components
│   └── theme/      store · hooks · components
└── shared/         api (httpClient) · ui (Button, Dialog, QueryBoundary ...) · store (uiStore) · hooks · lib · styles
```

**Напрямок залежностей:** `app → pages → features → shared`. `shared` нічого не знає про features
(токен у `httpClient` підключається через `setupApi`). `auth` — базова feature, від неї залежать
`recipes`, `favorites`, `planner`. UI ніколи не викликає `fetch`: компонент → hook (TanStack Query) →
repository → `httpClient`.

## Потік даних

`DummyJSON → httpClient → repository (DTO → domain) → queryOptions → useQuery → component`.
Формат відповіді API ізольований у `features/*/api/*Repository.ts` (mapping, вибір endpoint-у,
накладання сесійних змін).

## Server state та client state

| | Де | Приклади |
|---|---|---|
| **Server state** | TanStack Query | список і деталі рецептів, теги, автор рецепта (dependent query), `/auth/me`, мутації рецептів |
| **Client-owned state** (persist) | Zustand + localStorage | сесія (`auth`), обране, план харчування, тема |
| **Client/UI state** (без persist) | Zustand `uiStore` | Toast-повідомлення, діалог «Додати до плану» |
| **URL state** | React Router | `q`, `tag`, `sort`, `page`, `:recipeId` |

Обране та план зберігають лише id рецептів; самі рецепти завантажуються через TanStack Query і
кешуються, тому дані не дублюються.

## Ролі та авторизація (розширення №9)

Роль береться з поля `role` користувача DummyJSON (`GET /auth/me`).

| Дія | guest | user | moderator | admin |
|---|:-:|:-:|:-:|:-:|
| Каталог, деталі, пошук | ✓ | ✓ | ✓ | ✓ |
| Обране, план харчування | перехід на /login | ✓ | ✓ | ✓ |
| Редагування рецепта | — | — | ✓ | ✓ |
| Створення та видалення | — | — | — | ✓ |

Перевірки на кількох рівнях (не лише приховування кнопок): маршрути (`RequireAuth`,
`RequirePermission` → `/login` або 403), дія (`useRequirePermission`), мутація (`assertPermission`),
API-шар (`Authorization: Bearer` формується лише в `httpClient`).

Тестові облікові записи: `emilys` / `emilyspass` (admin). Щоб знайти користувачів з іншими ролями,
відкрийте `https://dummyjson.com/users?select=username,password,role` і виберіть записи з роллю
`moderator` та `user`.

## Темна тема з persistence (розширення №6)

`features/theme`: тема зберігається в Zustand (`persist`), початкове значення — системна
(`prefers-color-scheme`). Кольори задані CSS-змінними (`shared/styles/base.scss`, `[data-theme='dark']`),
а вбудований скрипт у `index.html` застосовує тему до першого малювання, тому «спалаху» немає.

## Відповідність вимогам

| Вимога | Реалізація |
|---|---|
| Дві пов'язані server-side сутності | рецепти ↔ користувачі (`recipe.userId` → `/users/:id`), також теги |
| Список і деталі | `/recipes`, `/recipes/:recipeId` |
| ≥ 4 маршрути, dynamic route, query params | `/recipes`, `/recipes/:recipeId`, `/recipes/new`, `/recipes/:recipeId/edit`, `/favorites`, `/planner`, `/login` |
| Пошук / фільтрація / сортування / пагінація | `q`, `tag`, `sort`, `page` в URL |
| CRUD-мутації | створення, редагування, видалення рецепта (`useMutation`) |
| ≥ 2 форми, Zod | Login, рецепт (create/edit), «Додати до плану» (предметна операція) |
| Zustand + persistence | `authStore`, `favoritesStore`, `plannerStore`, `themeStore`, `uiStore` |
| Repository | `recipeRepository`, `userRepository`, `authRepository` |
| ≥ 2 reusable UI | `Button`, `Dialog`, `ConfirmDialog`, `FormField`, `QueryBoundary`, `Pagination`, `Badge`, `PageHeader` |
| loading / error / empty / success, pending, retry | `QueryBoundary` (повтор запиту), `loading` у `Button`, повтор мутації в формі й діалозі |

## Обмеження DummyJSON

API імітує POST/PUT/DELETE і нічого не зберігає: створений рецепт отримує той самий id, а `GET`
для нього повертає 404. Тому `recipeOverlay` запам'ятовує успішні зміни в пам'яті на час сесії,
і після `invalidateQueries` каталог показує узгоджені дані (до перезавантаження сторінки).
Для реального бекенду цей файл не потрібен. API не поєднує пошук і тег: під час пошуку тег
не застосовується.

## Deployment (Vercel)

1. Завантажте проєкт у окремий GitHub-репозиторій.
2. На vercel.com: **Add New → Project**, оберіть репозиторій (Framework Preset: Vite).
3. Додайте змінну середовища `VITE_API_URL=https://dummyjson.com`.
4. Натисніть **Deploy**. Файл `vercel.json` перенаправляє всі адреси на `index.html`
   (потрібно для маршрутів React Router після оновлення сторінки).
5. Вставте отримане посилання в цей README.

## Коміти (приклад)

```
git switch -c feature/final-project
chore(lab-12): init vite react typescript project
feat(lab-12): add shared api client, ui components and theme tokens
feat(lab-12): add recipe repository and tanstack query hooks
feat(lab-12): add catalog with search filter sort and pagination
feat(lab-12): add recipe details page with author dependent query
feat(lab-12): add auth store roles and permissions
feat(lab-12): add recipe create edit delete mutations
feat(lab-12): add favorites and meal planner stores
feat(lab-12): add dark theme with persistence
docs(lab-12): add readme and deployment config
```

## Відповіді на контрольні запитання

1. **Server state** — дані, що живуть на сервері, клієнт має лише копію: вона може застаріти,
   потребує завантаження, кешування та оновлення (рецепти, автори). **Client/UI state** належить
   застосунку: тема, обране, план, відкритий діалог, Toast.
2. TanStack Query вирішує завдання server state: кеш, дедуплікація запитів, loading/error, повтор,
   інвалідація. Zustand — простий store для даних, яких немає на сервері. Різні проблеми — різні
   інструменти, і дані не дублюються.
3. `QueryClient` — центральний кеш запитів і налаштувань за замовчуванням (`retry`, `staleTime`).
   Через `QueryClientProvider` він доступний усім hooks (`useQuery`, `useMutation`, `useQueryClient`).
4. Query: `queryOptions` у `features/recipes/queries` (ключі через `recipeKeys`), обгортки
   `useRecipes`, `useRecipe`, `useRecipeTags`, `useRecipesByIds`, `useAuthor`. Mutations:
   `useCreateRecipe`, `useUpdateRecipe`, `useDeleteRecipe`, `useLogin` у `hooks/*Mutations.ts`.
5. Після мутації: `setQueryData` оновлює деталі рецепта, `invalidateQueries({ queryKey: recipeKeys.lists() })`
   змушує списки завантажитись заново, `removeQueries` прибирає видалений рецепт з кешу.
6. Repository відокремлює UI від API: ховає endpoint-и, формат DTO, mapping у domain та особливості
   API. Замінивши repository, UI змінювати не потрібно.
7. Лише в `shared/api/httpClient.ts` (запити, Authorization header, помилки) та в
   `features/*/api/*Repository.ts` (endpoint-и й mapping). Компоненти й hooks `fetch` не викликають.
8. API → `httpClient` → repository (DTO → domain) → `queryFn` у `queryOptions` → кеш TanStack Query →
   `useQuery` у hook → сторінка → компоненти.
9. Feature-first: код згруповано за функціональністю (recipes, auth, planner), тому feature
   легко знайти, змінити чи видалити, а залежності між частинами очевидні. У shared лежить лише
   справді спільне.
10. Client-owned: сесія, обране, план харчування, тема — їх немає на сервері (DummyJSON не зберігає
    такі дані), тому вони належать клієнту й зберігаються в localStorage через `persist`.
11. Route params: `/recipes/:recipeId` (`useParams`, `recipeId` ідентифікує рецепт). Query params:
    `q`, `tag`, `sort`, `page` через `useSearchParams` у `useRecipeSearchParams`; URL — єдине джерело
    правди, тому сторінку можна оновити або надіслати посиланням.
12. Zod-схеми (`recipeSchema`, `loginSchema`, `planSchema`) підключені через `zodResolver` у React
    Hook Form: помилки показуються біля полів, а `onSubmit` не викликається, поки дані невалідні.
13. Loading (`QueryBoundary`, «Завантаження...»), error з кнопкою «Спробувати ще», empty (порожній
    каталог чи результат пошуку), success, а також pending мутації (`loading` у `Button`), fetching
    при зміні сторінки (приглушена сітка) та помилка мутації з повтором.
14. Найскладнішим було узгодити змінні дані з API, що не зберігає зміни: після `invalidateQueries`
    список повертав би старі дані. Рішення — `recipeOverlay` у repository, що запам'ятовує зміни
    на час сесії та не виходить за межі data-access шару.
