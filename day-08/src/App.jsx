import { useEffect, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import DataBinding from './component/DataBinding.jsx';
import NestedData from './component/NestedData.jsx';
import WeatherApi from './component/WeatherApi.jsx';
import NasaApi from './component/NasaApi.jsx';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router'

function Home() {
  const navigate = useNavigate();

  return (
    <div className='container text-center py-2'>
      <h1>Welcome </h1>
      <h3>Below these four are different routes</h3>
      <button className='btn btn-primary m-2' onClick={() => navigate("/weather")}>
        See Weather
      </button>
      <button className='btn btn-primary m-2' onClick={() => navigate("/nestedData")}>
        Nested Data
      </button>
      <button className='btn btn-primary m-2' onClick={() => navigate("/DataBinding")}>
        Data Binding
      </button>
      <button className='btn btn-primary m-2' onClick={() => navigate("/NasaApi")}>
        Nasa APi Ex.
      </button>

    </div>
  )
}

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path='/weather' element={<WeatherApi></WeatherApi>}></Route>
          <Route path='/nestedData' element={<NestedData></NestedData>}></Route>
          <Route path='/DataBinding' element={<DataBinding></DataBinding>}></Route>
          <Route path='/NasaApi' element={<NasaApi></NasaApi>}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
