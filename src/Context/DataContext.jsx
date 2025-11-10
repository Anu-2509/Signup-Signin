import React from 'react'
import { useState } from 'react'
import { createContext } from 'react'
export const userContext = createContext(null);
const DataContext = (props) => {
    const [toggler, settoggler] = useState(false)
    const [users, setusers] = useState([])
  return (
    <userContext.Provider value={{toggler, settoggler,users, setusers}}>{props.children}</userContext.Provider>
  )
}

export default DataContext