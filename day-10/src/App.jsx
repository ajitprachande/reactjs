import { useState } from 'react'
import './App.css'
import './index.css';
import FormComponent from './component/FormComponent.jsx'
import FormikDemo from './component/FormikDemo.jsx';
import YupValidation from './component/YupValidation.jsx';

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      {/* <FormComponent></FormComponent> */}

      {/* 2. formik lib for form and validation */}
      {/* <FormikDemo></FormikDemo> */}

      {/* 3. Yup library */}
      <YupValidation></YupValidation>

    </div>
  )
}
export default App