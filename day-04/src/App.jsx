import { useEffect, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Countdown from './component/Contdown.jsx';

function App() {

  const [post, setPost] = useState([]);
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    const controller = new AbortController();

    async function loadPost() {
      try {
        setStatus("Loading");
        const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5", { signal: controller.signal });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();
        setPost(data)

        setStatus("Fetched successfully.")
      } catch (error) {
        if (error.name === "AbortError") {
          console.log("Fetch Aborted.");
        } else {
          setStatus("Error");
        }

      }
    }

    loadPost()

    return () => {
      //clean-up
      controller.abort();
    }
  }, []);

  return (
    <>

      <div style={{   }}>
        <h1>{status}</h1>
        <ul>
          {post.map((p) => (
            <li key={p.id} style={{border:"1px solid black", margin:"5px",background: "pink", textAlign:"left", listStyle:"none" }}>
              <h2>ID: {p.id}</h2>
              <h3 style={{color:"black"}}>Title: {p.title}</h3>
              <p style={{color: 'black'}}>Body: {p.body}</p>
            </li>
          ))}
        </ul>
      </div>
          <h1 style={{color:"red"}}>3Min countDown</h1>
          <Countdown></Countdown>
    </>
  )
}
export default App;



