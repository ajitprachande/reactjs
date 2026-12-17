# React.js Learning – Day 2

## Topics Covered

### 1. React Data Binding
- Learned how React uses one-way data binding to pass and display data in components.
- Understood how React updates the UI when component state changes.
- Learned about rendering lists using JavaScript's `.map()` method.
- Understood why React needs a unique `key` when rendering lists.

```jsx
key={index}
```

React uses keys to identify which items have changed, been added, or removed from a list.

### 2. API Fetching in React.js
Practiced fetching data from external APIs and displaying it dynamically in React components.

**Example 1: NASA API**
- Fetched data from NASA's free API.
- Displayed images and related information received from the API.

**Example 2: Weather API**
- Used the Open-Meteo Weather API to fetch real-time weather information.
- Displayed temperature, feels-like temperature, humidity, wind speed, and rainfall.
- Used `useEffect()` to fetch API data.
- Used `useState()` to store and display weather information.
- Implemented loading and error handling.

### 3. React Routing
- Learned how to navigate between different pages using React Router.
- Created a simple home page with a different different button.
- Navigated to a separate weather page containing the Weather API component.

### 4. Nested Data Representation

## Practical Implementation

Built a Weather Dashboard using React.js, JavaScript, and Bootstrap. Also practiced fetching external API data, displaying dynamic information, and navigating between components using React Router.

## Technologies Used

- React.js
- JavaScript
- Bootstrap
- React Router
- NASA API
- Open-Meteo Weather API