import React from 'react'
import { MdDeleteForever, MdCheck } from "react-icons/md";

const TodoList = ({handleDelete, t,checked,onChecked}) => {
    
  return (
    <li className='todo-item'>
                        <span className= {checked? "checkList" : "notCheckList"}>{t}</span>
                        <button className="check-btn" onClick={()=> {onChecked(t)}}><MdCheck /></button>
                        <button className="delete-btn"onClick={()=>{handleDelete(t)}}><MdDeleteForever /></button>
                    </li>
  )
}

export default TodoList