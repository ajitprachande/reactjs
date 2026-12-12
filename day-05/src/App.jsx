import { useState } from 'react';
import ManualForm from './manualForm.jsx';
import HookForm from './hookForm.jsx';
import './App.css'


function App() {
  const [tab, setTab] = useState("manual");

  return (
    <>
      <div>

        <div className="shell">
          <h1>Application</h1>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus, saepe?</p>
        </div>

        <div className="tab">
          <button onClick={() => setTab("manual")} className='btn'>Controlled - manual btn</button>
          <button onClick={() => setTab("hook")} className='btn'>React Hook Form</button>
        </div>

        <h1>Welcome All!!!</h1>
        <h3 style={{color: "black"}}>fill below form</h3>
        {(tab) ==="manual" ? <ManualForm /> : <HookForm />}

      </div>
    </>
  )
}

export default App
