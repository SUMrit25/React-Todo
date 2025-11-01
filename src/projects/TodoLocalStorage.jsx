const ls_key ="reactTodo"

export  const getLocalData = ()=>{
        const raw_Todo = localStorage.getItem(ls_key)
        if(!raw_Todo) return []
        return (JSON.parse(raw_Todo))
    }

export const setLocalData =(task)=>{
    return localStorage.setItem(ls_key, JSON.stringify(task))
}

