"C:/Users/harsh/CodeCast/clientimport React, { useState } from 'react'";
import { useNavigate } from 'react-router-dom';
import { Box, Button, Typography } from '@mui/material';

const Home = () => {
  const navigate = useNavigate();
  const [roomId, setRoomId] = useState('');

  const createNewRoom = () => {
    const newRoomId = Math.random().toString(36).substring(2, 8).toUpperCase();
    navigate(`/${newRoomId}/join`);
  };

  return (
    <Box sx={{ 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'center', 
      alignItems: 'center', 
      height: '100vh',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)'
    }}>
      <Typography variant="h2" gutterBottom>CODECAST</Typography>
      
      <Box sx={{ mt: 4 }}>
        <Button 
          variant="contained" 
          size="large" 
          onClick={createNewRoom}
          sx={{ mr: 2 }}
        >
          Create New Room
        </Button>
        
        <Button 
          variant="outlined" 
          size="large"
          onClick={() => {
            const id = prompt('Enter Room ID:');
            if (id) navigate(`/${id}/join`);
          }}
        >
          Join Existing Room
        </Button>
      </Box>
    </Box>
  );
};

export default Home;