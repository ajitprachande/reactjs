import { useState } from 'react'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "@fortawesome/fontawesome-free/css/all.min.css";
import {
  faHouse,
  faUser,
  faCartShopping,
  faMagnifyingGlass
} from "@fortawesome/free-solid-svg-icons";

import './App.css'
import ShoppingComponent from './component/ShoppingComponent.jsx';
import EventBindingComponent from './component/EventBindingComponent.jsx'
import TwoWayBinding from './component/TwoWayBinding.jsx';
import Flipcart from './component/Flipcart.jsx';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>

      <ShoppingComponent />
      {/* <EventBindingComponent></EventBindingComponent> */}
      {/* <TwoWayBinding></TwoWayBinding> */}
      {/* <Flipcart></Flipcart> */}

    </>
  )
}

export default App
