## Day 03 Understanding Reusable Components and Props

## In day03
Learned how to store data in an array, reuse components, pass data between components, and display multiple items dynamically in React.

## 1. Importing Components & CSS

I learned how to import CSS and another component into my main `App.jsx` file.

```jsx
import './App.css';
import CharacterCard from './Components/CharactersCard.jsx';
```

- `App.css` is used for styling the application.
- `CharacterCard` is a separate component that I created to display character information.
- Importing components allows me to use them inside another component.

This helps keep code organized and separated into smaller pieces.

## 2. Storing Data in an Array of Objects

I created an array called `characters` containing information about GOT characters.

Each character is stored as an object with properties like:

- `id` – unique identifier for a character
- `name` – character's name
- `role` – character's role
- `gender` – character's gender
- `family` – character's family

Instead of writing each character's information separately inside the UI, I store the data in an array and use it to render the cards.

This makes it easier to manage data and add new characters.

## 3. Reusable Components
Components are reusable pieces of UI. They help us break a large application into smaller, manageable parts and reuse the same structure wherever needed.

I created a `Demo` component and used it inside my main `App` component.

A reusable component allows me to create a piece of UI once and use it in different places.

Components help:
- Reduce code repetition.
- Keep the code organized.
- Make applications easier to maintain.
- Separate different parts of the UI.

## 4. Understanding Props

Props (properties) allow us to pass data from a parent component to a child component. They help us use the same component with different data.

In my code, I passed `name` and `children` to the `Demo` component.

##
- Component → defines what the UI structure looks like.
- Props → provide the information that the component uses.

```jsx
function Demo({ name, children }) {
  return (
    <>
      <h3>{name}</h3>
      <p>{children}</p>
    </>
  );
}
```

- `name` receives the value passed from the parent.
- `children` allows the component to display content placed inside its opening and closing tags.

For example:

```jsx
<Demo name="I'm Ajit">
  <div>
    Developer.
    <h3>Hobbies:</h3>
    <h5>Chess, cricket, badminton, coding</h5>
  </div>
</Demo>
```

The content written inside the `Demo` tags is passed to the component through `children`.

## 5. Rendering Lists Using map()

I used the JavaScript `map()` method to iterate over the characters array and render a `CharacterCard` component for each character.

```jsx
{characters.map((character) => (
  <CharacterCard
    key={character.id}
    Character={character}
  />
))}
```

### How it works

- `map()` goes through each object in the array.
- `character` represents the current character being processed.
- Each iteration returns a `CharacterCard` component.
- The character's data is passed to the child component using props.

Instead of manually creating eight character cards, React allows me to generate them from the data.

## 6. Understanding the key Prop

When rendering a list of components, React needs a unique `key` for each item.

```jsx
<CharacterCard
  key={character.id}
  Character={character}
/>
```

The `key` helps React identify which item has changed, been added, or been removed from a list.

It helps React manage list updates more efficiently.

## 🔄 Learning Flow

Data → Array → map() → Component → Props → UI

