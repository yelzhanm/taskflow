# TaskFlow — Modular Frontend Architecture (React + Redux Toolkit)

TaskFlow is a project-management and analytics single-page application built to demonstrate a **modular, scalable and maintainable frontend architecture**.

It contains five independent functional modules:

| Feature | What it does |
|---|---|
| **auth** | Login, session restore (token in localStorage), protected routes, profile editing, logout |
| **tasks** | Projects and tasks: create, change status, delete, filter by project/status, debounced search |
| **dashboard** | Analytics: KPI tiles, tasks-by-status donut chart, progress-by-project bar chart, activity chart |
| **notifications** | Notification list, unread counter (bell), mark-all-read, dismiss |
| **settings** | Dark/light theme, notification preferences, API delay, simulated API errors |

![Dashboard](docs/screenshots/2-dashboard.png)

---

## 1. Installation and running

Requirements: **Node.js 18+** (https://nodejs.org) and npm.

```bash
git clone <your-repo-url>
cd taskflow
npm install      # install dependencies
npm run dev      # start the dev server -> open http://localhost:5173
```

Other commands:

```bash
npm run build    # production build into dist/
npm run preview  # serve the production build
```

**Demo account:** `demo@taskflow.dev` / `demo123` (pre-filled on the login page).

> Tip for the demo: open **Settings → Simulate API errors** to see the error state and the *Retry* button, and move the **API delay** slider to see the loading state.

---

## 2. Technology stack

| Concern | Choice |
|---|---|
| UI library | React 18 (function components + hooks) |
| Build tool | Vite 5 |
| Global state | Redux Toolkit (`createSlice`, `createAsyncThunk`, `createSelector`, `createListenerMiddleware`) |
| Routing | React Router 6 (nested and protected routes) |
| Charts | Recharts |
| API | Mock REST API (`src/core/api`) with configurable latency and failures, data persisted in localStorage |

---

## 3. Architecture

![Architecture diagram](docs/architecture.png)

The application is split into **four layers**. Dependencies point only downwards:

```
app  ──►  features  ──►  shared
                 └────►  core
```

* **app** – composition root: creates the store, defines routes, wires features together (listeners).
* **features** – independent business modules. A feature **never imports another feature**.
* **shared** – reusable UI components and hooks that know nothing about business logic.
* **core** – infrastructure: the API client and the mock database.

### Patterns used

* **Feature-based (vertical slice) architecture** – all code of one feature lives in one folder.
* **Container / Presenter** – `containers/` read the store and dispatch actions; `components/` are pure UI that receive data and callbacks through props.
* **Global state with Redux Toolkit** – one slice per feature; async work in thunks with `pending / fulfilled / rejected` states.
* **Custom hooks as a facade** – e.g. `useTasks()` hides actions and selectors from the page.
* **Listener middleware as an event bus** – cross-feature communication without direct imports.
* **Public API per feature** – each feature exports only what others may use via `index.js`.

### Communication between independent features

```mermaid
sequenceDiagram
    participant U as User
    participant T as tasks (TaskForm)
    participant S as Redux store
    participant L as app/listeners.js
    participant N as notifications
    participant D as dashboard
    U->>T: clicks "+ Add task"
    T->>S: dispatch(addTask) → pending
    S-->>T: addTask.fulfilled (task saved by API)
    S->>L: action observed
    L->>N: dispatch(pushNotification)
    L->>D: dispatch(fetchStats)
    N-->>U: bell counter +1
    D-->>U: charts updated
```

---

## 4. Project structure

```
src/
├── main.jsx                    # entry point: <Provider store> + <BrowserRouter>
├── app/                        # APP LAYER (composition root)
│   ├── App.jsx                 # routes, start-up logic
│   ├── store.js                # configureStore: combines all feature reducers
│   ├── listeners.js            # cross-feature reactions (event bus)
│   └── UserMenu.jsx            # top-bar user block
├── core/
│   └── api/
│       ├── apiClient.js        # async request(): latency + simulated errors
│       └── mockDb.js           # in-memory data + localStorage persistence
├── shared/                     # SHARED LAYER (no business logic)
│   ├── components/             # Button, Card, Loader, ErrorMessage, AsyncContent, Layout
│   ├── hooks/                  # useLoadOnce, useDebounce, useDocumentTitle
│   └── styles/global.css       # theme variables (light/dark) and styles
└── features/                   # FEATURES LAYER
    ├── auth/
    │   ├── api/authApi.js              # data access
    │   ├── model/authSlice.js          # state, thunks, selectors (business logic)
    │   ├── components/                 # LoginForm, ProfileCard (presenters)
    │   ├── containers/                 # LoginPage, ProfilePage, ProtectedRoute
    │   └── index.js                    # public API of the feature
    ├── tasks/
    │   ├── api/tasksApi.js
    │   ├── model/tasksSlice.js, useTasks.js
    │   ├── components/                 # TaskForm, TaskFilters, TaskList, TaskItem
    │   ├── containers/TasksPage.jsx
    │   └── index.js
    ├── dashboard/
    │   ├── api/analyticsApi.js
    │   ├── model/dashboardSlice.js
    │   ├── components/                 # StatCard, StatusPieChart, ProjectProgressChart, ActivityChart
    │   ├── containers/DashboardPage.jsx
    │   └── index.js
    ├── notifications/
    │   ├── api/notificationsApi.js
    │   ├── model/notificationsSlice.js
    │   ├── components/                 # NotificationList, NotificationBell
    │   ├── containers/                 # NotificationsPage, NotificationBellContainer
    │   └── index.js
    └── settings/
        ├── model/settingsSlice.js
        ├── components/SettingsForm.jsx
        ├── containers/SettingsPage.jsx
        └── index.js
```

### Responsibilities inside a feature

| Folder | Responsibility | May use |
|---|---|---|
| `api/` | Data access: talks to the API client | `core/api` |
| `model/` | Business logic and state: slice, thunks, selectors, feature hooks | own `api/` |
| `components/` | Presentation: renders props, raises events via callbacks | `shared/` |
| `containers/` | Glue: selects state, dispatches actions, passes props to presenters | own `model/`, own `components/`, `shared/` |
| `index.js` | Public API — the only file other layers import | — |

---

## 5. Asynchronous state management

Every async slice uses the same predictable status machine:

```
idle ──dispatch──► loading ──► succeeded
                         └───► failed ──Retry──► loading
```

* `createAsyncThunk` generates `pending / fulfilled / rejected` actions automatically.
* Reducers are the **only** place where state changes (immutable updates via Immer).
* `<AsyncContent>` (shared) renders spinner / error + Retry / content for any status.
* `useLoadOnce()` (shared hook) loads data only once per session and returns `reload` for Retry.

---

## 6. Screenshots

| Login | Tasks | Notifications | Dark theme |
|---|---|---|---|
| ![](docs/screenshots/1-login.png) | ![](docs/screenshots/3-tasks.png) | ![](docs/screenshots/4-notifications.png) | ![](docs/screenshots/5-dark.png) |

---

## 7. Documentation

* `docs/architecture.png` / `docs/architecture.svg` — system architecture diagram
* `docs/Technical_Report.pdf` — technical report (architecture evaluation, comparison with alternatives, justification)
