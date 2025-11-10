import React, { useContext } from 'react'
import Signin from './Components/Signin'
import Signup from './Components/Signup'
import Users from './Components/Users'
import { useState } from 'react'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { userContext } from './Context/DataContext'
const App = () => {

const {toggler} = useContext(userContext)

  return (
    <div>
      <div>
        {toggler ? 
          (<Signin/>)
          :
          (<Signup/>)
        }
      </div>
        <Users /> 
        <ToastContainer/>
    </div>
  )
}

export default App
