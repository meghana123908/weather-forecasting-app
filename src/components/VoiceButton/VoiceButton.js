import React from 'react';
import { IconButton, Tooltip } from '@mui/material';
import MicIcon from '@mui/icons-material/Mic';
import MicOffIcon from '@mui/icons-material/MicOff';

const VoiceButton = ({ isListening, onClick, disabled }) => {
  return (
    <Tooltip title={isListening ? 'Listening...' : 'Voice Search'}>
      <IconButton
        onClick={onClick}
        disabled={disabled}
        sx={{
          color: isListening ? '#ff4444' : 'white',
          animation: isListening ? 'pulse 1.5s infinite' : 'none',
          '@keyframes pulse': {
            '0%': { opacity: 1 },
            '50%': { opacity: 0.5 },
            '100%': { opacity: 1 },
          },
          '&:hover': {
            color: '#2d95bd',
          },
        }}
      >
        {isListening ? <MicIcon /> : <MicOffIcon />}
      </IconButton>
    </Tooltip>
  );
};

export default VoiceButton;
