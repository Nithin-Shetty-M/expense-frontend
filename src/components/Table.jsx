import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

import axios from 'axios'
import { host } from './Api';
export default function BasicTable({fetchData,refresh}) {
  const navigate=useNavigate();
  const handleDelete=async(id)=>{
    try {
      const res=await axios.delete(`${host}/delete/${id}`)
      console.log(res)
       if(res.data.success){
                  toast.success(res.data.message)}
                  refresh()
    } catch (error) {
      // toast.error(res.data.message)
      console.log(error)
      
    }
  }
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>Sl.No</TableCell>
            <TableCell >Title</TableCell>
            <TableCell >Category</TableCell>
            <TableCell >Amount</TableCell>
            <TableCell >Date</TableCell>
            <TableCell >Action</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {fetchData.map((row,index) => (
            <TableRow
              key={row._id}
              // key={row.title}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            ><TableCell component="th" scope="row">
                {index+1}
              </TableCell>
              <TableCell component="th" scope="row">
                {row.title}
              </TableCell>
              <TableCell >{row.category}</TableCell>
              <TableCell >{row.amount}</TableCell>
              <TableCell >{row.createdAt}</TableCell>
              {/* <TableCell >{row.updateAt}</TableCell> */}
              <TableCell >
                <Button color='secondary' onClick={()=>navigate(`/update/${row._id}`)}>Edit</Button>
                <Button color='error' onClick={()=>handleDelete(`${row._id}`)}>Delete</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
