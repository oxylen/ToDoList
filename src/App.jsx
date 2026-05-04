import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function ToDo(){
  return (
    <ul>
      <li>vaisselle</li>
      <li>ménage</li>
      <li>lessive</li>
      <li>cuisine</li>
    </ul>
  )
}

function App() {
  const DATE = new Date()
  return( 
    <>
      <h1>ma ToDoList</h1>
      <h2>{DATE.toLocaleString()}</h2>
      <ToDo />
    </>
  )
}

export default App
