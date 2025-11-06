import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import './index.css'
import Hello from "./cwiczenia1/Hello.jsx";
import Greetings from "./cwiczenia1/Greetings.jsx";
import Owoce from "./cwiczenia1/Owoce.jsx";
import Counter from "./cwiczenia1/Counter.jsx";
import UserCard from "./cwiczenia1/UserCard.jsx";
import Cwiczenia2 from "./cwiczenia2/Cwiczenia2.jsx";
import ReactRouter from "./ReactRouter/ReactRouter.jsx";
import Powitanie from "./cwiczenia4/Powitanie.jsx";
import PierwszeRysowanie from "./cwiczenia4/PierwszeRysowanie.jsx";
import Klik from "./cwiczenia4/klik.jsx";
import Zegar from "./cwiczenia4/Zegar.jsx";

function App() {

  return (
    <>
        <Powitanie />
        <PierwszeRysowanie />
        <Klik />
        <Zegar />
    </>
  )
}

export default App
