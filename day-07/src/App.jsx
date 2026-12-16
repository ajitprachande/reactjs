import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import RegisterComponent from './components/register.jsx';

import IndexPage from './components/IndexPage.jsx'

function App() {
  const [component, setComponent] = useState(false);

  return (
    <>
      <div>
        <IndexPage> </IndexPage>
        {/* <RegisterComponent></RegisterComponent> */}

      </div>
    </>
  )
}

export default App
