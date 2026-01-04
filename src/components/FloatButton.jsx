import Box from '@mui/material/Box';
import Fab from '@mui/material/Fab';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import FavoriteIcon from '@mui/icons-material/Favorite';
import NavigationIcon from '@mui/icons-material/Navigation';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

export default function FloatingActionButtons() {
    const mystyle={
        position:"absolute",
        right:20,
        bottom:20
    }
    const navigate=useNavigate();
  return (
    <Box>
      <Fab color="primary" 
        aria-label="add" sx={mystyle} onClick={()=>navigate('/insert')} >
        <AddIcon />Add
      </Fab>
      {/* <Link to="/insert"><Fab color="primary" 
        aria-label="add" sx={mystyle} >
        <AddIcon />Add
      </Fab></Link> */}
      {/* <Fab color="secondary" aria-label="edit">
        <EditIcon />
      </Fab>
      <Fab variant="extended">
        <NavigationIcon sx={{ mr: 1 }} />
        Navigate
      </Fab>
      <Fab disabled aria-label="like">
        <FavoriteIcon />
      </Fab> */}
    </Box>
  );
}
