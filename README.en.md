# Learn Python Core

**[Русский](README.md)** · [English](README.en.md)

<p align="left">
  <a href="https://github.com/baileyseye/learn-python-core/actions/workflows/deploy-course.yml"><img src="https://github.com/baileyseye/learn-python-core/actions/workflows/deploy-course.yml/badge.svg" alt="CI"></a>
  <img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT">
  <img src="https://img.shields.io/badge/Python-3.11%2B-3776AB?logo=python&logoColor=white" alt="Python 3.11+">
  <img src="https://img.shields.io/badge/demo-GitHub%20Pages-2ea44f?logo=github" alt="Demo">
</p>

A Python course from zero to your first web API: **9 modules, 62 lessons, 62 runnable files**. Inside are real sources from this very repository, interactive practice with Python running in the browser, progress and self-checks.

Website: **https://baileyseye.github.io/learn-python-core/**

| [![Home page](screenshots/home.jpg)](screenshots/home-full.jpg) **Home**: the route, progress and nine module cards | [![Lesson page](screenshots/lesson.jpg)](screenshots/lesson.jpg) **Lesson**: goal, ideas, real code, program output, practice and quiz |
| --- | --- |
| [![Practice](screenshots/practice.jpg)](screenshots/practice.jpg) **Editor**: Python highlighting, hints, draft saving | [![Check result](screenshots/practice-result.jpg)](screenshots/practice-result.jpg) **Check**: a real run via Pyodide and tests for every condition |

## What’s inside

- **Lessons from real code.** Every snippet on the site is a slice of a file from `src/python`, with matching line numbers. The site does not keep separate “learning” copies.
- **Interactive practice.** A CodeMirror editor with Python highlighting, execution via Pyodide (Python in WebAssembly) and real tests. Complex tasks are split into steps 1–2 with their own checks, and the main task is step 3. Code is never sent to a server.
- **Honest program output.** The sync script runs every file and saves the real stdout.
- **Progress in localStorage** with JSON export and import.
- **Dark and light themes**, mobile version, Starlight search.
- **Reference:** a cheat sheet, a comparison with Java, common mistakes.
- **For the author:** a file inventory and the route map.

## Curriculum

| # | Module | Topics |
| --- | --- | --- |
| 1 | Language basics | reading code, the first program, functions, variables, dictionaries, numbers, strings, conditionals, loops, input/output |
| 2 | Collections | slices, lists, tuples, dictionaries, sets, comprehensions, lambda/key, sorting |
| 3 | Errors and files | exceptions, files, JSON/CSV |
| 4 | Classes and objects | classes, custom errors, dataclass, property, inheritance, composition, dunder, protocols |
| 5 | Functions and generators | *args/**kwargs, closures, decorators and decorators with parameters, iterators, generators, context managers, itertools |
| 6 | Standard library | datetime, collections, re, random/statistics, logging |
| 7 | Tests and quality | venv, pytest, testing practice, types, debugging, project structure, mini project |
| 8 | Web and frameworks | HTTP client, HTTP server, Pydantic, FastAPI, SQLite, SQL workshop, async/await, gather |
| 9 | Beyond the core | threads, processes and async, the GIL and internals, fixtures and mock, algorithms and data structures |

## Quick start

### Python only

You need Python 3.11+ (tested on 3.12+). Most examples use only the standard library; modules 7–8 need `pytest`, `fastapi` and `pydantic`: install them with `pip`.

```bash
py src/python/basics/01_hello.py
```

On macOS/Linux:

```bash
python3 src/python/basics/01_hello.py
```

### Course website

You need Node.js 20+.

```bash
npm install
npm run dev
```

The site opens at `http://localhost:4321/learn-python-core/`.

Production build:

```bash
npm run build
npm run preview
```

## Opening in an editor

### VS Code

1. Install the **Python** extension.
2. Open the `learn-python-core` folder.
3. Run files with the **Run Python File** button or `Ctrl+F5`.

### PyCharm Community

1. **Open** → the `learn-python-core` folder.
2. Choose a Python 3.11+ interpreter.
3. Run a file with the green arrow.

### IntelliJ IDEA

The repository has shared Run Configurations in `.run/`:

- **Frontend: dev** runs `npm run dev`;
- **Frontend: build** runs `npm run build`.

IDEA opens Python files as text; to run them you need the Python plugin or a terminal.

## Commands

```bash
npm run dev            # синхронизация данных + Astro dev server
npm run sync           # пересобрать generated.json из src/python
npm run check:data     # проверить, что generated.json не устарел
npm run check:practice # прогнать эталонные решения через их тесты
npm run check:pyodide  # прогнать все решения и шаги в реальном Pyodide
npm run build          # production-сборка в dist/
npm run preview        # локальный просмотр сборки
```

You can also run the Python tests directly:

```bash
py -m pytest
```

## How it works

The Python sources in `src/python` are the single source of truth.

1. `scripts/extract-sources.py` reads the AST: functions, classes, methods, line ranges.
2. `scripts/sync-course-data.mjs` runs every file and writes the real output to `site/src/data/generated.json`.
3. Lesson metadata lives in `site/src/data/lessons/module-*.mjs`: goal, ideas, function references, practice, quiz.
4. The script verifies that every `focus.function` reference exists and that the file runs. If not, the build fails with a clear error.
5. Astro Starlight builds the static site.

### Interactive checking

Practice runs in a Web Worker:

1. Pyodide is loaded from jsDelivr (about 10 MB, once per tab).
2. The user’s code is executed via `exec`, and stdout is captured.
3. The lesson tests run in the same namespace.
4. Results for every test are returned to the interface.
5. Without internet access, a structural check kicks in (brackets, TODO, similarity to the reference), but it does not execute code.

## Structure

```text
learn-python-core/
├── src/python/                 # 62 учебных файла
│   ├── basics/
│   ├── collections/
│   ├── errors/
│   ├── oop/
│   ├── functional/
│   ├── stdlib/
│   ├── testing/
│   ├── web/
│   └── advanced/
├── site/src/
│   ├── components/             # Astro-компоненты
│   ├── content/docs/           # старт, справочник, «что дальше»
│   ├── data/
│   │   ├── modules.mjs
│   │   ├── lessons/module-1..9.mjs
│   │   ├── course.mjs
│   │   ├── sidebar.mjs
│   │   └── generated.json      # генерируется
│   ├── pages/
│   ├── scripts/                # CodeMirror, Pyodide, прогресс, квиз
│   └── styles/custom.css
├── scripts/
│   ├── extract-sources.py
│   └── sync-course-data.mjs
├── .github/workflows/deploy-course.yml
├── astro.config.mjs
├── ec.config.mjs
└── package.json
```

## Adding a lesson

1. Create a file in `src/python/<module>/` with functions and `main()`.
2. Add the lesson to `site/src/data/lessons/module-N.mjs`:

```js
{
  id: 'my-lesson',
  title: 'Моя тема',
  summary: 'О чём урок.',
  minutes: 8,
  goal: 'Что читатель поймёт.',
  ideas: ['идея 1', 'идея 2'],
  sources: [{ file: 'basics/my_file.py', focus: [{ function: 'my_function', note: '...' }] }],
  practice: {
    task: 'Напиши функцию...',
    hint: 'Подсказка.',
    starter: 'def my_function():\n    pass\n',
    solution: 'def my_function():\n    return 42',
    tests: ['assert my_function() == 42']
  },
  quiz: [{ q: '...', options: ['a', 'b'], answer: 0, explain: '...' }]
}
```

3. Run `npm run sync` and `npm run dev`.

Practice tests are ordinary Python expressions. They have access to a `stdout` variable holding the captured output.

## Deployment

The `.github/workflows/deploy-course.yml` workflow builds the site and publishes `dist` to GitHub Pages.

In the repository settings: **Settings → Pages → Source: GitHub Actions**.

If the repository has a different name, change `base` in `astro.config.mjs` and `githubSourcePath` in `site/src/utils/url.js`.

## License

MIT. See [LICENSE](LICENSE).
