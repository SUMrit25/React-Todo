import React, { useEffect, useState } from 'react'

const TodoDate = () => {
    const [dateTime , setDateTime] = useState("")
    const getDateTime =()=>{
        const now = new Date();
        const date = now.toLocaleDateString();
        const time = now.toLocaleTimeString();

        setDateTime(`${date}-${time}`)
    }

    useEffect(()=>
        {const interval =setInterval(getDateTime, 1000)

            return ()=> clearInterval(interval)
        },[])
  return (
    <header>
            <h1>Todo List</h1>
            <h2 className='date-time'>
                {dateTime}
            </h2>
        </header>
  )
}

export default TodoDate