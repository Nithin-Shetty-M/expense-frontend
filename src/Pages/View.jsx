import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import React, { useEffect, useState } from 'react'
import Table from '../components/Table'
import FButton from '../components/FloatButton'
import axios from 'axios'
import { host } from '../components/Api'

export default function View() {
  const [expenses,setExpenses]=useState([]);
  const fetchData=async()=>{
       try {
             const res=await axios.get(`${host}/view`)
  console.log("response" ,res.data)
  if(res.data.success){
  setExpenses(res.data.data)
  }
       }
       catch(error)
       {
console.log(error)
       }
      }
  //useeffect
  useEffect(()=>{
    fetchData();

  },[])
  
  return (
    <div><Typography sx={{textAlign:'center',fontWeight:'bold',backgroundColor:'aqua'}}>Expense Tracker</Typography>
    <Box>
      <Table fetchData={expenses} refresh={fetchData}/>
     <FButton/>
    
    </Box></div>
  )
}
