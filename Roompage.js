import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { io } from 'socket.io-client';
import { Box, Button, Typography, Paper, TextField } from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';

const RoomPage = () => {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const [code, setCode] = useState('');
  const [users, setUsers] = useState([]);
  const [output, setOutput] = useState('Output will appear here after compilation.');
  const [username, setUsername] = useState('');
  const [language, setLanguage] = useState('python3'); // Changed to match your image

  useEffect(() => {
    const savedUsername = localStorage.getItem('username');
    if (!savedUsername) {
      navigate(`/${roomId}/join`);
    } else {
      setUsername(savedUsername);
      const socket = io('http://localhost:5000');
      
      socket.emit('join-room', roomId, savedUsername);

      socket.on('code-update', (newCode) => {
        setCode(newCode);
      });

      socket.on('user-list', (userList) => {
        setUsers(userList);
      });

      return () => {
        socket.emit('leave-room', roomId, savedUsername);
        socket.disconnect();
      };
    }
  }, [roomId, navigate]);

  const handleCodeChange = (e) => {
    const newCode = e.target.value;
    setCode(newCode);
    const socket = io('http://localhost:5000');
    socket.emit('code-change', roomId, newCode);
  };

  const copyRoomId = () => {
    navigator.clipboard.writeText(roomId);
    alert('Room ID copied!');
  };

  const leaveRoom = () => {
    localStorage.removeItem('username');
    navigate('/');
  };

  const executeCode = async () => {
    setOutput('Running code...');
    
    try {
      const response = await axios.post(
        'https://judge0-ce.p.rapidapi.com/submissions',
        {
          source_code: code,
          language_id: 71, // 71 = Python
          stdin: ''
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'X-RapidAPI-Key': '873c1a79b4mshdaee7a6920b121cp11c8c6jsn2543a97c2b5f',
            'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com'
          },
          params: {
            base64_encoded: 'false',
            wait: 'true'
          }
        }
      );

      const result = response.data;
      
      if (result.compile_output) {
        setOutput(`Compile Error:\n${result.compile_output}`);
      } else if (result.stderr) {
        setOutput(`Runtime Error:\n${result.stderr}`);
      } else {
        setOutput(result.stdout || "Code executed (no output)");
      }
    } catch (error) {
      setOutput(`API Error: ${error.message}`);
    }
  };

  return (
    <Box sx={{ 
      display: 'flex', 
      flexDirection: 'column',
      height: '100vh',
      backgroundColor: '#f5f5f5'
    }}>
      {/* Header */}
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'space-between',
        alignItems: 'center',
        p: 2,
        borderBottom: '1px solid #e0e0e0'
      }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
          CODECAST
        </Typography>
        <Box>
          <Button 
            variant="outlined" 
            startIcon={<ContentCopyIcon />}
            onClick={copyRoomId}
            sx={{ mr: 1 }}
          >
            Copy Room ID
          </Button>
          <Button 
            variant="outlined" 
            color="error"
            onClick={leaveRoom}
          >
            Leave Room
          </Button>
        </Box>
      </Box>

      {/* Members List */}
      <Box sx={{ 
        p: 2,
        borderBottom: '1px solid #e0e0e0',
        minHeight: '60px'
      }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>
          Members
        </Typography>
        {users.map((user, index) => (
          <Typography key={index} variant="body2" sx={{ display: 'flex', alignItems: 'center' }}>
            <span style={{ marginRight: '8px' }}>•</span> {user}
          </Typography>
        ))}
      </Box>

      {/* Code Editor and Output */}
      <Box sx={{ 
        display: 'flex', 
        flex: 1,
        p: 2,
        gap: 2
      }}>
        {/* Code Editor */}
        <Box sx={{ flex: 2 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>
            python3
          </Typography>
          <TextField
            multiline
            fullWidth
            rows={20}
            variant="outlined"
            value={code}
            onChange={handleCodeChange}
            placeholder="Write your code here..."
            sx={{ 
              fontFamily: 'monospace',
              backgroundColor: 'white',
              borderRadius: 1,
              '& .MuiOutlinedInput-root': {
                padding: '10px'
              }
            }}
          />
        </Box>
        
        {/* Compiler Output */}
        <Box sx={{ flex: 1 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>
            Compiler Output (python3)
          </Typography>
          <Paper elevation={0} sx={{ 
            p: 2, 
            height: 'calc(100% - 48px)',
            backgroundColor: 'white',
            borderRadius: 1,
            display: 'flex',
            flexDirection: 'column'
          }}>
            <Box sx={{ 
              flex: 1,
              fontFamily: 'monospace',
              whiteSpace: 'pre-wrap',
              backgroundColor: '#f8f8f8',
              p: 2,
              borderRadius: 1,
              minHeight: '200px',
              mb: 2
            }}>
              {output}
            </Box>
            <Button 
              variant="contained" 
              fullWidth
              onClick={executeCode}
              sx={{ 
                mt: 'auto',
                height: '40px',
                textTransform: 'none',
                fontSize: '1rem'
              }}
            >
              Run Code
            </Button>
          </Paper>
        </Box>
      </Box>
    </Box>
  );
};

export default RoomPage;