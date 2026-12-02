import { useState } from 'react';
import './App.css';
import CharacterCard from './Components/CharactersCard.jsx';

const characters = [
  {
    id: 1,
    name: "Jon Snow",
    role: "warrior",
    gender: "male",
    family: "Targaryen family"
  },
  {
    id: 2,
    name: "Bran stark",
    role: "three-eyed raven",
    gender: "male",
    family: "stark family"
  }, {
    id: 3,
    name: "Jammie lannister",
    role: "warrior",
    gender: "male",
    family: "lannister family"
  }, {
    id: 4,
    name: "Sansa stark",
    role: "norths queen",
    gender: "female",
    family: "strak"
  },
  {
    id: 5,
    name: "Theon greyjoy",
    role: "warrior",
    gender: "male",
    family: "greyjoy family"
  }, {
    id: 6,
    name: "Tyrion lannister",
    role: "Master of Coin",
    gender: "male",
    family: "lannister family"
  },
  {
    id: 7,
    name: "Aarya Stark",
    role: "warrior",
    gender: "female",
    family: "Stark family"
  }, {
    id: 8,
    name: "Daenerys Targaryen",
    role: "Mother of Dragon",
    gender: "female",
    family: "Daenerys Stormborn"
  },
]

function Demo({ name, children }) {
  return (
    <>
      <h3>{name}</h3>
      <p>
        {children}
      </p>
    </>
  )
}

function App() {

  const [counter, setCounter] = useState(0);

  return (
    <>
      <h1>Welcome Back!!!</h1>
      <Demo name="I'm Ajit">
        <div>
          developer.
          <h3>Hobbies:</h3>
          <h5>chess, cricket, badminton, coding</h5>
        </div>
      </Demo>

      <h1>GOT Characters</h1>
      <section style={{ display: "flex", gap: "1em", flexWrap: "wrap", flexDirection: "row", justifyContent: "center", }}>
        {characters.map((character) => (
          <CharacterCard key={character.id} Character={character} OneWord={character.id === 2 ? "King Of 6 kingdom" : undefined}></CharacterCard>
        ))}
      </section>
      <div>
        <h1>Counter {counter}</h1>

        <div>
          <button style={{ height: "70px", width: "70px", fontSize: "30px", margin: "5px" }}
            onClick={() => { setCounter(counter + 1) }}>➕</button>
          <button style={{ height: "70px", width: "70px", fontSize: "30px", margin: "5px" }}
            onClick={() => setCounter((counter) => Math.max(counter - 1, 0))} >➖</button>
        </div>  
        <button style={{ width: "150px", fontSize: "25px", fontWeight: "bold", marginBottom: "15px" }}
          onClick={() => setCounter(0)}>Reset to 0</button>

      </div>



    </>
  )
}
export default App