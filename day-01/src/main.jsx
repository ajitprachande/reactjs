import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import BuyBtn from './btn.jsx'
import BattleCard from './venue.jsx';

createRoot(document.getElementById('root')).render(
  <>
    <App></App>
    <BuyBtn></BuyBtn>
    <BattleCard></BattleCard>
  </>
)
