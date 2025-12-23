import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, TextField, Button, Typography, Paper } from '@mui/material';

const JoinRoom = () => {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');

  const handleJoin = () => {
    if (username.trim()) {
      localStorage.setItem('username', username);
      navigate(`/room/${roomId}`);
    }
  };

  return (
    <Box sx={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      height: '100vh',
      backgroundColor: '#f5f5f5'
    }}>
      <Paper elevation={0} sx={{ 
        padding: '40px',
        width: '350px',
        borderRadius: '8px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <Typography 
          variant="h5" 
          align="center" 
          gutterBottom
          sx={{
            fontWeight: 'bold',
            marginBottom: '30px',
            color: '#333'
          }}
        >
          Enter the ROOM ID
        </Typography>
        
        <TextField
          fullWidth
          label="ROOM ID"
          value={roomId}
          margin="normal"
          disabled
          sx={{
            marginBottom: '20px',
            '& .MuiInputBase-root': {
              height: '45px'
            }
          }}
        />
        
        <TextField
          fullWidth
          label="USERNAME"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          margin="normal"
          sx={{
            marginBottom: '25px',
            '& .MuiInputBase-root': {
              height: '45px'
            }
          }}
        />
        
        <Button
          fullWidth
          variant="contained"
          onClick={handleJoin}
          sx={{ 
            height: '45px',
            marginBottom: '15px',
            backgroundColor: '#1976d2',
            '&:hover': {
              backgroundColor: '#1565c0'
            }
          }}
        >
          JOIN
        </Button>
        
        <Typography 
          variant="body2" 
          align="center" 
          sx={{ 
            color: '#666',
            fontSize: '14px'
          }}
        >
          Don't have a room ID?{' '}
          <Button 
            onClick={() => navigate('/')}
            sx={{
              textTransform: 'none',
              padding: 0,
              minWidth: 'auto',
              color: '#1976d2',
              '&:hover': {
                backgroundColor: 'transparent',
                textDecoration: 'underline'
              }
            }}
          >
            create New Room
          </Button>
        </Typography>
      </Paper>
    </Box>
  );
};

export default JoinRoom;