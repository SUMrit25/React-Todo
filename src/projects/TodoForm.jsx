import React, { useState } from 'react'

const TodoForm = ({handleSubmit}) => {
    const [inputValue, setInputValue] = useState({})

    const handleInputChange=(value)=>{
        setInputValue({id: value, content:value, checked: false})
    }

    const handleFormSubmit =(e)=>{
        e.preventDefault();
        handleSubmit(inputValue)
        setInputValue({id: "", content:"", checked: false})
    }

  return (
    <section className='form'>
                <form onSubmit={handleFormSubmit}>
                    <div>
                        <input type="text" className='todo-input' autoComplete='off' value={inputValue.content} onChange={(e)=>handleInputChange(e.target.value)}/>
                    </div>
                    <div style={{marginLeft: "20px"}}>
                        <button className="todo-btn" type='submit'>Add task</button>
                    </div>
                </form>
            </section>
  )
}

export default TodoForm