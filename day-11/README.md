# React Forms, Formik, Yup & React Hooks

## 1. Formik and Yup Validation Day-2

Implemented form validation using **Formik** and **Yup** in React.

### Formik

Formik provides the following components:

| Component | Responsibility |
|---|---|
| `<Formik>` | Manages form state and validation |
| `<Form>` | Form wrapper that handles submission |
| `<Field>` | Connects input fields with Formik |
| `<ErrorMessage>` | Displays validation error messages |

### Yup

**Common Yup methods:**

- `yup.object()` – Creates an object validation schema.
- `yup.string()` – Validates string values.
- `.required()` – Makes a field mandatory.
- `.email()` – Checks email format.
- `.min()` – Defines minimum length.
- `.max()` – Defines maximum length.

### Example

```jsx
validationSchema={yup.object({
    email: yup.string().email().required(),
    password: yup.string().min(6).required()
})}
```

---

## 2. React Hooks

### What are React Hooks?

React Hooks are special functions that allow functional components to use React features such as state, lifecycle-related effects, context, and references.

### Responsibilities and Related React APIs

React provides different APIs and supporting packages for rendering and DOM operations.

| API / Package | Responsibility |
|---|---|
| React DOM | Renders React components into the browser DOM |
| React DOM Server | Generates HTML from React components on the server |
| React Test Renderer | Renders components into a testable JavaScript tree |
| React Shallow Renderer | Historically used for shallow component rendering; now deprecated |

### DOM Manipulation

DOM manipulation means interacting with the Document Object Model (DOM).

Common operations include:

- Adding elements.
- Removing elements.
- Updating element content.
- Updating element attributes.

**Note:** React generally handles DOM updates through its rendering process instead of requiring manual DOM manipulation.

### React DOM Server

React DOM Server provides methods to render React components into HTML on the server.

Common use cases:

- Server-side rendering (SSR).
- Generating HTML before it reaches the browser.
- Improving initial page rendering and supporting search engine indexing.

**Important:** WebSockets and implicit AJAX are not responsibilities of React DOM Server.

### Test Renderer

React Test Renderer is a testing utility that renders React components into a JavaScript object tree.

It helps developers inspect component output and test component behavior.

### Shallow Renderer

Shallow rendering means rendering a component without rendering its child components deeply.

It was historically used for isolated component testing. The React shallow renderer is now deprecated.

---

## 3. Examples of React Hooks

React provides built-in Hooks and developers can also create custom Hooks.

### Common Built-in Hooks

| Hook | Purpose |
|---|---|
| `useState` | Manages component state |
| `useEffect` | Handles side effects |
| `useContext` | Accesses context values |
| `useRef` | Stores references to DOM elements or mutable values |
| `useMemo` | Memoizes calculated values |
| `useCallback` | Memoizes function references |
| `useReducer` | Manages complex state logic |

### Examples of Custom Hooks and Hook Utilities

The following are examples of custom Hooks or third-party Hook utilities, not built-in React Hooks:

- `useOnClickOutside`
- `useAnimation`
- `useHover`
- `useLocalStorage` (similar to your `useLocalStore`)
- `useRequireAuth`
- `useRouter`
- `useAuth`
- `useEventListener`

---

## 4. useState and useEffect

### useState

Used to create and manage state inside functional components.

```jsx
const [count, setCount] = useState(0);
```

- `count` – Current state value.
- `setCount` – Function to update the state.
- `0` – Initial state value.

### useEffect

Used to handle side effects in functional components.

Examples:

- Fetching API data.
- Setting timers.
- Adding event listeners.
- Cleaning up subscriptions.

### useEffect Dependency Patterns

| Syntax | Behavior |
|---|---|
| `useEffect(() => {})` | Runs after every render |
| `useEffect(() => {}, [])` | Runs after initial mount |
| `useEffect(() => {}, [state])` | Runs after mount and when `state` changes |

### Component Lifecycle with useEffect

React functional components have three important lifecycle phases:

1. **Mounting:** Component is added to the DOM.
2. **Updating:** Component renders again due to state or prop changes.
3. **Unmounting:** Component is removed from the DOM.

The cleanup function inside `useEffect` executes when the component unmounts or before the effect runs again when its dependencies change.

---

## 5. Learnings:

- Formik manages form state and submission.
- Yup defines form validation rules.
- React Hooks allow functional components to use React features.
- `useState` manages component state.
- `useEffect` handles side effects and cleanup operations.
- React handles DOM updates through its rendering process.
- Custom Hooks help reuse component logic.