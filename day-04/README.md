# React Learning: Fetch API, useEffect & AbortController

### 1. useState Hook
I learned how to use the `useState` hook to manage data and status in a React component.

I created two states:

- `post`: Stores the posts received from the API.
- `status`: Tracks the current API request status.

```jsx
const [post, setPost] = useState([]);
const [status, setStatus] = useState("idle");
```

### 2. useEffect Hook

I learned how to use `useEffect` to perform side effects in React.

In this project, I used `useEffect` to fetch posts when the component renders.

```jsx
useEffect(() => {
  // API request logic
}, []);
```

The empty dependency array (`[]`) means the effect runs after the initial render.

### 3. Fetch API

I learned how to fetch data from an external API using JavaScript's `fetch()` method.

API used: https://jsonplaceholder.typicode.com/posts?_limit=5

```jsx
const response = await fetch(url);
const data = await response.json();
setPost(data);
```

What I understood:
- `fetch()` sends an HTTP request.
- `await` waits for the response.
- `response.json()` converts the response body into JavaScript data.
- `setPost(data)` updates the React state.

### 4. Async and Await

I learned how to work with asynchronous JavaScript using `async` and `await`.

An API request takes time to complete. Using `await` allows JavaScript to wait for the result before moving to the next statement inside the async function.

### 5. HTTP Error Handling

I learned how to check whether an API request was successful using `response.ok`.

```jsx
if (!response.ok) {
  throw new Error(`HTTP ${response.status}`);
}
```

Important: `fetch()` does not automatically throw an error for HTTP errors such as 404 or 500. We need to check `response.ok` ourselves.

### 6. AbortController

One of the important concepts I learned was `AbortController`.

It helps cancel an ongoing API request.

```jsx
const controller = new AbortController();

fetch(url, {
  signal: controller.signal
});
```

To cancel the request:

```jsx
controller.abort();
```

Why do we need it?

When a component unmounts while an API request is still running, we can cancel the request to avoid unnecessary network operations and prevent unwanted state updates.

### 7. useEffect Cleanup Function

I learned that `useEffect` can return a cleanup function.

```jsx
return () => {
  controller.abort();
};
```

React runs this cleanup when the component unmounts and before an effect runs again due to changed dependencies.

### 8. Try-Catch Error Handling

```jsx
try {
  // API request
} catch (error) {
  if (error.name === "AbortError") {
    console.log("Fetch Aborted.");
  } else {
    setStatus("Error");
  }
}
```

This helps distinguish between an intentionally cancelled request and other errors.

### 9. Rendering API Data Using map()

I learned how to display multiple posts dynamically using JavaScript's `map()` method.

```jsx
{post.map((p) => (
  <li key={p.id}>
    <h2>ID: {p.id}</h2>
    <h3>Title: {p.title}</h3>
    <p>Body: {p.body}</p>
  </li>
))}
```

Instead of writing each post manually, React renders the list based on the API data.

I also learned why the `key` prop is important: it helps React identify individual list items when updating the UI.

### 10. Reusable Components

I created a separate `Countdown` component and imported it into my `App.jsx` file.

```jsx
import Countdown from './component/Contdown.jsx';
```

This helped me understand how to split an application into smaller, reusable components.

---

## Concepts Covered

- React `useState`
- React `useEffect`
- Fetch API
- Async / Await
- HTTP response handling
- Try-Catch
- AbortController
- useEffect cleanup function
- Dynamic rendering using `map()`
- React list keys
- Component imports and reusability
