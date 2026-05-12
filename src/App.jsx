import { useState } from 'react'
import './App.css'

const TODOS = [{todo: "cuisine", date: "25/05/26", checked: true, heure: 5, categorie: "nourriture"},
                {todo: "ménage", date: "26/05/26", checked: true, heure: 3, categorie: "entretien"},
                {todo: "lessive", date: "27/05/26", checked: false, heure: 7, categorie: "entretien"}]

function ToDo({todo, heureRestante}){

  const [heure, setHeure] = useState(heureRestante)

  function handleClick(){
    // alert(todo.todo)
  }

  function handleClickMinus(){
    if(heure>0){
      setHeure(heure - 1)
    }
  }

  function handleClickPlus(){
    setHeure(heure + 1)
  }

  if(todo.checked){
    return (
      <li className='green' onClick={handleClick}>
        <button onClick={handleClickMinus}>-</button>
        <button onClick={handleClickPlus}>+</button>
        <input type="checkbox" defaultChecked/>
        {todo.todo} - {todo.date} - temps restant : {heure} heures
      </li>
    )
  }
  return (
  <li className='orange' onClick={handleClick}>
    <button onClick={handleClickMinus}>-</button>
    <button onClick={handleClickPlus}>+</button>
    {todo.todo} - {todo.date} - temps restant : {heure} heures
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

  const [nourriture, setNourriture] = useState(true)
  const [entretien, setEntretien] = useState(true)

  const DATE = new Date()
  const LIST_TASK = []
  // const LIST_TASK_2 = []
  // const LIST_TASK_3 = []

  // TODOS.forEach(task => {
  //   LIST_TASK.push(<ToDo key={(TODOS.indexOf(task))} todo={task} heureRestante={task.heure}/>)
  // })

  const TODOLIST = TODOS.filter(element => {
    if( element.categorie == 'nourriture' && !nourriture == true ){ return false }
    if( element.categorie == 'entretien' && !entretien == true ){ return false }
    return true
  })

  TODOLIST.forEach(task => {
    LIST_TASK.push(<ToDo key={(TODOLIST.indexOf(task))} todo={task} heureRestante={task.heure}/>)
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
      <section>
        Nourriture <input type="checkbox" name="nourriture" id="nourriture" checked={nourriture} onChange={()=>setNourriture(!nourriture)}/>
        Entretien <input type="checkbox" name="entretien" id="entretien" checked={entretien} onChange={()=>setEntretien(!entretien)}/>
      </section>
      <Form onSubmit={(event)=>handleSubmit(event)}/>
    </>
  )
}

export default App