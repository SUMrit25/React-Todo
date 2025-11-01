import React, { useEffect, useState } from 'react'
import "./Todo.css"
import TodoForm from './TodoForm';
import TodoList from './TodoList';
import TodoDate from './TodoDate';
import { getLocalData, setLocalData } from './TodoLocalStorage';


const Todo = () => {
    
    const [task, setTask] = useState(()=>getLocalData())

    const handleFormSubmit =(inputValue)=>{
    //validations
        const {id, content, checked} = inputValue
        if(!content) return;

        const contentMatch = task.find((elem)=>elem.content===content);
        if(contentMatch) return;

        setTask((prev)=> [...prev,{id, content, checked}])
        // if(task.includes(inputValue)){
        //     return
        // }

        // setTask((prev)=> [...prev, inputValue])
    }


// set data from localStorage
    setLocalData(task)

// deletebtn
    const handleDeleteBtn = (data)=>{
        //console.log(t)
        const newData = task.filter((d)=>d.content!==data)
        setTask(newData)
    }
//clear All
    const handleClear =()=>{
        setTask([])
    }

    const handleChecked =(value)=>{
        // console.log(value)
        const updatedTask = task.map((t)=>{
            if (t.content=== value){
                return {...t, checked: !t.checked}
            }
            else{
                return t
            }

            
    })
    setTask(updatedTask)
    }
  return (
    <section className='todo-container'>
        <TodoDate />
        <TodoForm  handleSubmit ={handleFormSubmit}/>
        <section className='myUnOrdList'>
            <ul>
                {task.map((t)=>(
                    <TodoList key={t.id} handleDelete= {handleDeleteBtn} t={t.content} onChecked={handleChecked} checked={t.checked} />
                ))}
            </ul>
        </section>
        <section>
            <button className="clear-btn" onClick={handleClear}>Clear All</button>
        </section>
    </section>
  )
}

export default Todo