import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

const TODOS = [{todo: "cuisine", date: "25/05/26", checked: true},
                {todo: "ménage", date: "26/05/26", checked: true},
                {todo: "lessive", date: "27/05/26", checked: false}]

function ToDo({todo}){
  function handleClick(){
    alert(todo.todo)
  }

  if(todo.checked){
    return (
      <li className='green' onClick={handleClick}>
        <input type="checkbox" defaultChecked/>
        {todo.todo} - {todo.date}
      </li>
    )
  }
  return (
  <li className='orange' onClick={handleClick}>
    {todo.todo} - {todo.date}
  </li>
)
}

// function TodoTernaire({todo}){
//   return (
//     todo.checked ? <li className='green'><input type="checkbox" defaultChecked/>{todo.todo} - {todo.date}</li> :   <li className='orange'>{todo.todo} - {todo.date}</li>
//   )
// }

// function TodoAnd({todo}){
//   return (
//     <li>
//       {todo.todo} - {todo.date}
//       {todo.checked && " ✓"}
//     </li>
//   )
// }

function Form({onSubmit}){
  function handleChange(event){
    console.log(event.target.value)
  }

  return(
    <form action="POST" onSubmit={onSubmit}>
      <input type="text" placeholder='La ToDo' onChange={(event)=>handleChange(event)}/>
      <input type="text" placeholder='La Date' onChange={(event)=>handleChange(event)}/>
      <input type="submit"/>
    </form>
  )
}

function App() {
  const DATE = new Date()
  const LIST_TASK = []
  // const LIST_TASK_2 = []
  // const LIST_TASK_3 = []

  TODOS.forEach(task => {
    LIST_TASK.push(<ToDo key={(TODOS.indexOf(task))} todo={task}/>)
  })

  // TODOS.forEach(task => {
  //   LIST_TASK_2.push(<TodoTernaire key={(TODOS.indexOf(task))} todo={task}/>)
  // })

  // TODOS.forEach(task => {
  //   LIST_TASK_3.push(<TodoAnd key={(TODOS.indexOf(task))} todo={task}/>)
  // })

  function handleSubmit(event){
    event.preventDefault()
    const INPUTS = document.querySelectorAll('input[type="text"]')
    INPUTS.forEach((input)=>
      console.log(input.value)
    )
  }

  return( 
    <>
      <h1>ma ToDoList</h1>
      <h2>{DATE.toLocaleString()}</h2>
      <ul>
        {LIST_TASK}
        {/* {LIST_TASK_2}
        {LIST_TASK_3} */}
      </ul>
      <Form onSubmit={(event)=>handleSubmit(event)}/>
    </>
  )
}

export default App
