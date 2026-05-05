import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

const TODOS = [{todo: "cuisine", date: "25/05/26"},
                {todo: "ménage", date: "26/05/26"},
                {todo: "lessive", date: "27/05/26"}]

function ToDo({todo, date}){
  return (
    <li>{todo} - {date}</li>
  )
}

function App() {
  const DATE = new Date()
  const LIST_TASK = []

  TODOS.forEach(task => {
    LIST_TASK.push(<ToDo key={(TODOS.indexOf(task))} todo={task.todo} date={task.date}/>)
  })

  return( 
    <>
      <h1>ma ToDoList</h1>
      <h2>{DATE.toLocaleString()}</h2>
      <ul>
        {LIST_TASK}
      </ul>
    </>
  )
}

export default App
