# Day 02: Understanding State & useState in React

# Build Counter App
![Counter functionality](./src/assets/counterSC.png)

## 1. What is State?

State is data that a React component remembers and manages. When that data changes, React updates the UI to reflect the new value.

For example, in my counter application, the counter value is state because it changes when we increment, decrement, or set a new number.

## 2. What is useState?

`useState` is a React Hook that allows us to create and manage state inside a functional component.

It gives us two things:
- A variable that stores the current value of the state.
- A function that updates that value.

### Syntax

```jsx
const [count, setCount] = useState(0);
```

- `count` → stores the current counter value.
- `setCount` → updates the counter value.
- `useState(0)` → initializes the counter with `0`.

## 3. How does React update the UI automatically?

In normal JavaScript, if we change a variable, the browser doesn't automatically update the UI just because the variable changed.

React works differently. When we update state using its setter function, React knows that the data has changed. It re-renders the component and updates the UI wherever that state is used.

**The flow:**

1. The user performs an action, such as clicking a button.
2. The state update function is called.
3. React updates the state.
4. React re-renders the component.
5. The UI displays the updated value.

We don't have to manually find an HTML element and change its text. React manages that update for us.

## 4. What I implemented in my Counter App

### Increment
Increases the counter value by 1.

### Decrement
Decreases the counter value by 1.

### Reset
Resets the counter value to 0.

### Set Counter
Allows the user to enter a number into a form and set the counter directly to that number.

## 5. Why is this important in React?

State makes UI interactive and dynamic. Instead of manually manipulating HTML elements, we update the state, and React takes care of reflecting those changes in the UI.

## 6. What makes React special?

React makes building interactive user interfaces easier by connecting the UI with data (state).

Whenever the state changes, React updates the relevant UI to reflect the latest data. This makes applications easier to manage, especially when multiple elements depend on the same data.

### My key takeaway is

> In React, I don't need to manually update the UI every time my data changes. I update the state, and React handles updating the UI for me.