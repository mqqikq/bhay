# BHaY — деплой

Сайт статический (HTML/CSS/JS, без сборки). Ему нужен только хостинг —
место, где лежат файлы, чтобы у сайта был адрес в интернете.

Вещи добавляются **локальной формой** `tools/new-item.html` (без бэкенда),
поэтому **никакой Netlify-админки не требуется** — проще всего GitHub Pages.

---

## Вариант A (рекомендуется) — GitHub Pages

Бесплатно, из того же репозитория, без сторонних сервисов.
Правки кода уже совместимы: все пути относительные, роутинг вещей на `#hash` —
работает даже если сайт лежит в подпапке `username.github.io/<репо>/`.

1. Залить проект в репозиторий (один раз):
   ```bash
   cd bhay
   git init
   git add .
   git commit -m "BHaY site"
   git branch -M main
   git remote add origin https://github.com/<аккаунт>/<репо>.git
   git push -u origin main
   ```
2. GitHub → репозиторий → **Settings → Pages**.
3. **Source: Deploy from a branch**, ветка **main**, папка **/ (root)** → Save.
4. Через минуту сайт живёт на `https://<аккаунт>.github.io/<репо>/`.
5. Свой домен — там же в **Pages → Custom domain**.

Файл `.nojekyll` уже лежит в корне — он говорит GitHub Pages отдавать файлы
как есть, без обработки Jekyll.

> `netlify.toml` и `_redirects` в проекте — только для Netlify, GitHub Pages их
> игнорирует. Можно оставить, мешать не будут.

### Как добавлять вещи (без Netlify)
1. Открыть `tools/new-item.html` в браузере (двойной клик по файлу).
2. Заполнить поля, выбрать фото → **Вygenerovať**.
3. **Скопировать JSON** → вставить в `data/items.json` перед последней `]`.
4. **Stiahnuť fotky (ZIP)** → распаковать в папку `images/`
   (внутри уже готовый `lot-0X/1.jpg …`, размер и имена в порядке).
5. Закоммитить и запушить:
   ```bash
   git add data/items.json images/
   git commit -m "Nový kus: lot-0X"
   git push
   ```
   GitHub Pages пересоберётся сам за ~минуту.

Продать вещь → в форме/в JSON поставить `"sold": true` (уедет в архив, серой).

---

## Вариант B (опционально) — Netlify + Decap (визуальная админка)

Нужен, только если хочется, чтобы друг правил вещи **через форму в браузере на
сайте** (`/admin`), а не через локальный инструмент. Тогда:

1. Repo → Netlify: **Add new site → Import an existing project** → выбрать репо.
   Build command пусто, Publish directory `.` (уже в `netlify.toml`).
2. **Site settings → Identity → Enable**, Registration → **Invite only**.
3. Identity → **Services → Git Gateway → Enable**.
4. Identity → **Invite users** → e-mail друга (придёт письмо, задаёт пароль).
5. Друг заходит на `/admin`, правит, жмёт Publish → коммит → пересборка.

Файлы Decap уже готовы: `static/admin/index.html`, `static/admin/config.yml`.

---

## Чек-лист перед публикацией

- [ ] Заменить `BHAY.instagram` в `js/app.js` на верный профиль.
- [ ] Реальные фото в `images/lot-0X/` вместо прямых ссылок на старый netlify
      в `data/items.json` (можно прогнать через форму — она их и переименует).
- [ ] Реальные мерки, цены, статусы вещей.
- [ ] Фото мастерской для `o-znacke` (сейчас плейсхолдеры).
- [ ] Логотип-файл (сейчас плейсхолдер).
- [x] OG-картинка `images/og.jpg` — подключена на всех страницах.
      Когда появится домен: поменять относительный путь `images/og.jpg` в мета-тегах
      на абсолютный `https://домен/images/og.jpg` (Facebook/Instagram надёжнее читают
      абсолютные URL). Можно перегенерировать под настоящий логотип.
- [ ] Нормальный favicon (сейчас заглушка-буква «B»).
- [ ] Свой домен.
