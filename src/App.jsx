import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function ToDo({todo, date}){
  return (
    <li>{todo} - {date}</li>
  )
}

function App() {
  const DATE = new Date()
  return( 
    <>
      <h1>ma ToDoList</h1>
      <h2>{DATE.toLocaleString()}</h2>
      <ul>
        <ToDo todo={"cuisine"} date={"25/05/26"}/>
        <ToDo todo={"ménage"} date={"26/05/26"}/>
        <ToDo todo={"lessive"} date={"27/05/26"}/>
      </ul>
    </>
  )
}

export default App
