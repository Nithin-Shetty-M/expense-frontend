import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Structure from './components/Structure'
import View from './Pages/View'
import Form from './components/Form'
import Add from './Pages/Add'
import { ToastContainer, toast } from 'react-toastify';

import EditForm from './Pages/Edit'


function App() {
  const [count, setCount] = useState(0)
  const mystyle={justifyContent:"center"}

  return (
    <>
      <BrowserRouter>
      <Routes>
        
        <Route path="/" element={<View/>}/>
        <Route path="/insert" element={<Add/>}/>
        <Route path="/update/:id" element={<EditForm/>}/>

        
        </Routes>
        <ToastContainer />
        </BrowserRouter>
    </>
  )
}

export default App
