import React, { useState, useEffect, useRef } from 'react';
// No need for @ionic/react or Plugins imports
import { startNativeSpeechRecognition } from '@/services/nativeSpeech';
import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Alert,
  Paper,
  keyframes
} from '@mui/material';
import MicIcon from '@mui/icons-material/Mic';
import MicOffIcon from '@mui/icons-material/MicOff';
import StopCircleIcon from '@mui/icons-material/StopCircle';

const pulse = keyframes`
  0%, 100% { 
    transform: scale(1);
    opacity: 1;
  }
  50% { 
    transform: scale(1.1);
    opacity: 0.8;
  }
`;

interface VoiceInputProps {
  onItemDetected: (itemName: string) => void;
  disabled?: boolean;
}

declare global {
  interface Window {
    webkitSpeechRecognition: any;
    SpeechRecognition: any;
  }
}

const VoiceInput: React.FC<VoiceInputProps> = ({ onItemDetected, disabled }) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [isSupported, setIsSupported] = useState(true);
  const recognitionRef = useRef<any>(null);

  // Only initialize browser SpeechRecognition if not on native
  useEffect(() => {
    const isNative = !!(window as any).Capacitor && (window as any).Capacitor.isNativePlatform && (window as any).Capacitor.getPlatform() === 'android';
    if (isNative) {
      setIsSupported(true);
      return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setIsSupported(false);
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = 'en-US';
    recognition.maxAlternatives = 1;
    recognition.onstart = () => {
      setIsListening(true);
      setError(null);
    };
    recognition.onresult = (event: any) => {
      const current = event.resultIndex;
      const transcriptText = event.results[current][0].transcript;
      setTranscript(transcriptText);
    };
    recognition.onerror = (event: any) => {
      setError('Voice recognition error: ' + event.error);
      setIsListening(false);
    };
    recognition.onend = () => {
      setIsListening(false);
    };
    recognitionRef.current = recognition;
    return () => {
      if (recognitionRef.current) recognitionRef.current.abort();
    };
  }, []);

  const handleStartListening = async () => {
    setTranscript('');
    setError(null);
    setOpenDialog(true);
    const isNative = !!(window as any).Capacitor && (window as any).Capacitor.isNativePlatform && (window as any).Capacitor.getPlatform() === 'android';
    if (isNative) {
      setIsListening(true);
      try {
        const result = await startNativeSpeechRecognition();
        setTranscript(result || '');
        setIsListening(false);
      } catch (err) {
        setError('Native voice recognition failed');
        setIsListening(false);
      }
      return;
    }
    if (!recognitionRef.current) {
      setError('Voice recognition not available');
      return;
    }
    try {
      recognitionRef.current.start();
    } catch (err) {
      setError('Failed to start voice recognition');
    }
  };

  const handleStopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  };

  const handleConfirm = () => {
    if (transcript.trim()) {
      console.log('🎤 Confirmed item:', transcript);
      onItemDetected(transcript.trim());
      handleClose();
    }
  };

  const handleClose = () => {
    handleStopListening();
    setOpenDialog(false);
    setTranscript('');
    setError(null);
  };

  if (!isSupported) {
    return null; // Don't render button if not supported
  }

  return (
    <>
      <Button
        variant="outlined"
        startIcon={<MicIcon />}
        onClick={handleStartListening}
        disabled={disabled}
        sx={{
          borderColor: 'primary.main',
          color: 'primary.main',
          '&:hover': {
            borderColor: 'primary.dark',
            backgroundColor: 'primary.light',
            transform: 'translateY(-2px)',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
          },
          transition: 'all 0.3s ease',
          textTransform: 'none',
          fontWeight: 600,
          px: 3,
          py: 1.5
        }}
      >
        Voice Input
      </Button>

      <Dialog 
        open={openDialog} 
        onClose={handleClose}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Box display="flex" alignItems="center" gap={1}>
            {isListening ? <MicIcon color="error" /> : <MicOffIcon />}
            <Typography variant="h6">
              {isListening ? 'Listening...' : 'Voice Input'}
            </Typography>
          </Box>
        </DialogTitle>
        
        <DialogContent>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <Paper
            elevation={0}
            sx={{
              p: 3,
              backgroundColor: isListening ? 'error.light' : 'grey.100',
              border: '2px dashed',
              borderColor: isListening ? 'error.main' : 'grey.300',
              borderRadius: 2,
              minHeight: 100,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 2,
              transition: 'all 0.3s ease'
            }}
          >
            {isListening && (
              <Box
                sx={{
                  width: 80,
                  height: 80,
                  borderRadius: '50%',
                  backgroundColor: 'error.main',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  animation: `${pulse} 1.5s ease-in-out infinite`
                }}
              >
                <MicIcon sx={{ fontSize: 40, color: 'white' }} />
              </Box>
            )}

            <Typography 
              variant="h5" 
              sx={{ 
                textAlign: 'center',
                minHeight: 60,
                color: transcript ? 'text.primary' : 'text.secondary',
                fontWeight: transcript ? 600 : 400
              }}
            >
              {transcript || (isListening ? 'Say the item name...' : 'Click Start to begin')}
            </Typography>

            {isListening && (
              <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>
                Speak clearly. Examples: "Toothbrush", "Running shoes", "Phone charger"
              </Typography>
            )}
          </Paper>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2 }}>
          {isListening ? (
            <Button
              onClick={handleStopListening}
              startIcon={<StopCircleIcon />}
              variant="contained"
              color="error"
              fullWidth
            >
              Stop Recording
            </Button>
          ) : (
            <>
              <Button onClick={handleClose}>
                Cancel
              </Button>
              <Button
                onClick={handleConfirm}
                variant="contained"
                disabled={!transcript.trim()}
              >
                Add Item
              </Button>
            </>
          )}
        </DialogActions>
      </Dialog>
    </>
  );
};

export default VoiceInput;
