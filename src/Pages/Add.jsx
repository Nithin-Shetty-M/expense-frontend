import { Button, FormControl, InputLabel, MenuItem, Paper, Select, TextField } from '@mui/material'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { host } from '../components/Api'
import { toast } from 'react-toastify'


export default function Form() {
    const navigate=useNavigate()
    const [formData,setFormData]=useState(
        {
            title:"",
            amount:"",
            category:""
        }
    )
    
    const handlesubmit =async() =>{
     try {
           const res=await axios.post(`${host}/add`,formData)
        //    console.log(res)
        if(res.data.success){
            toast.success(res.data.message)
            
        }
        navigate("/")

     } catch (error) {
        toast.error(res.data.message)
        console.log(error)
        
     }
    }
  return (
    <div>
        <Box><Typography>Insert My Expenses
            </Typography></Box>
        <Box>
            <Paper>
                <TextField id="outlined-basic" label="Expense Title" variant="outlined"  fullWidth sx={{mb:2}} onChange={(e)=> setFormData({...formData,title:e.target.value})} value={formData.title}/>
                <TextField type="number" id="outlined-basic" onChange={(e)=> setFormData({...formData,amount:e.target.value})} value={formData.amount} label="Amount" variant="outlined"  fullWidth sx={{mb:2}}/>
                <FormControl fullWidth>
  <InputLabel id="demo-simple-select-label">Category</InputLabel>
  <Select
    labelId="demo-simple-select-label"
    id="demo-simple-select"
    onChange={(e)=> setFormData({...formData,category:e.target.value})} 
    value={formData.category}
    label="Age"
   
  >
    <MenuItem value={"Food"}>Food</MenuItem>
    <MenuItem value={"Transport"}>Transport</MenuItem>
    <MenuItem value={"Othef"}>Other</MenuItem>
  </Select>
</FormControl>
<Button variant="contained" fullWidth sx={{mb:2}} onClick={handlesubmit}>Submit</Button>
<Button variant="contained" fullWidth sx={{mb:2}} onClick={()=>navigate('/')}>Return to the response</Button>
            </Paper>
        </Box>
    </div>
    
  )
}