import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Container,
  Box,
  TextField,
  Button,
  Typography,
  Card,
  CardContent,
  Alert,
  CircularProgress,
  Divider,
  InputAdornment,
  keyframes
} from '@mui/material';
import { useAuth } from '@/contexts/AuthContext';
import LuggageIcon from '@mui/icons-material/Luggage';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
`;

const slideIn = keyframes`
  from { 
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, demoLogin } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isDemoLoading, setIsDemoLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const result = await login(email, password);
      if (result.success) {
        navigate('/airline');
      } else {
        setError(result.message);
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setError('');
    setIsDemoLoading(true);

    try {
      const result = await demoLogin();
      if (result.success) {
        navigate('/airline');
      } else {
        setError(result.message);
      }
    } catch (err) {
      setError('Demo login failed');
    } finally {
      setIsDemoLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 2,
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url("https://images.unsplash.com/photo-1595588350903-0f8e3e18dd89?w=1920&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.6,
          zIndex: 0,
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(135deg, rgba(30, 58, 95, 0.75) 0%, rgba(77, 157, 224, 0.65) 50%, rgba(102, 212, 231, 0.55) 100%)',
          backdropFilter: 'blur(4px)',
          zIndex: 1,
        }
      }}
    >
      <Container maxWidth="sm" sx={{ position: 'relative', zIndex: 2 }}>
        <Card
          elevation={24}
          sx={{
            borderRadius: 3,
            overflow: 'hidden',
            animation: `${slideIn} 0.6s ease-out`,
            background: 'rgba(255, 255, 255, 0.98)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            boxShadow: '0 20px 60px rgba(102, 126, 234, 0.4)'
          }}
        >
          <CardContent sx={{ padding: 5 }}>
            {/* Animated Header */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mb: 4,
                animation: `${slideIn} 0.8s ease-out`,
                gap: 1
              }}
            >
              <Box
                sx={{
                  animation: `${float} 3s ease-in-out infinite`,
                  display: 'flex'
                }}
              >
                <LuggageIcon sx={{ fontSize: 48, color: '#667eea', fontWeight: 'bold' }} />
              </Box>
              <Typography
                variant="h4"
                component="h1"
                sx={{
                  fontWeight: 900,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  letterSpacing: '-0.5px'
                }}
              >
                PackWise
              </Typography>
            </Box>

            <Typography
              variant="h5"
              component="h2"
              sx={{
                textAlign: 'center',
                mb: 1,
                fontWeight: 700,
                color: '#333',
                animation: `${slideIn} 0.9s ease-out`
              }}
            >
              Welcome Back! 👋
            </Typography>

            <Typography
              variant="body1"
              color="textSecondary"
              sx={{
                textAlign: 'center',
                mb: 4,
                animation: `${slideIn} 1s ease-out`,
                fontSize: '0.95rem',
                lineHeight: 1.5
              }}
            >
              Smart packing starts here. Login to continue your journey.
            </Typography>

            {/* Error Alert */}
            {error && (
              <Alert
                severity="error"
                sx={{
                  mb: 3,
                  borderRadius: 2,
                  backgroundColor: '#ffebee',
                  animation: `${slideIn} 0.3s ease-out`
                }}
              >
                {error}
              </Alert>
            )}

            {/* Login Form */}
            <Box component="form" onSubmit={handleLogin}>
              <TextField
                fullWidth
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField(null)}
                margin="normal"
                variant="outlined"
                disabled={isLoading}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon
                        sx={{
                          color: focusedField === 'email' ? '#667eea' : '#bbb',
                          transition: 'color 0.3s ease'
                        }}
                      />
                    </InputAdornment>
                  )
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    transition: 'all 0.3s ease',
                    '&:hover fieldset': {
                      borderColor: '#667eea'
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#667eea',
                      boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.1)'
                    }
                  },
                  '& .MuiOutlinedInput-input::placeholder': {
                    opacity: 0.7
                  }
                }}
              />

              <TextField
                fullWidth
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setFocusedField('password')}
                onBlur={() => setFocusedField(null)}
                margin="normal"
                variant="outlined"
                disabled={isLoading}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon
                        sx={{
                          color: focusedField === 'password' ? '#667eea' : '#bbb',
                          transition: 'color 0.3s ease'
                        }}
                      />
                    </InputAdornment>
                  )
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    transition: 'all 0.3s ease',
                    '&:hover fieldset': {
                      borderColor: '#667eea'
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#667eea',
                      boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.1)'
                    }
                  }
                }}
              />

              <Button
                fullWidth
                variant="contained"
                color="primary"
                size="large"
                type="submit"
                sx={{
                  mt: 4,
                  mb: 2,
                  borderRadius: 2,
                  textTransform: 'none',
                  fontSize: '1rem',
                  fontWeight: 600,
                  padding: '12px 24px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  boxShadow: '0 10px 30px rgba(102, 126, 234, 0.3)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 15px 40px rgba(102, 126, 234, 0.4)'
                  },
                  '&:active': {
                    transform: 'translateY(0)'
                  }
                }}
                disabled={isLoading}
              >
                {isLoading ? (
                  <CircularProgress size={24} sx={{ color: 'white' }} />
                ) : (
                  'Login'
                )}
              </Button>
            </Box>

            <Divider sx={{ my: 3, fontWeight: 600, color: '#999' }}>OR</Divider>

            {/* Demo Login Button */}
            <Button
              fullWidth
              variant="outlined"
              color="primary"
              size="large"
              onClick={handleDemoLogin}
              sx={{
                mb: 3,
                borderRadius: 2,
                textTransform: 'none',
                fontSize: '1rem',
                fontWeight: 600,
                padding: '12px 24px',
                borderWidth: '2px',
                borderColor: '#667eea',
                color: '#667eea',
                transition: 'all 0.3s ease',
                '&:hover': {
                  borderColor: '#764ba2',
                  backgroundColor: 'rgba(102, 126, 234, 0.05)',
                  transform: 'translateY(-2px)'
                }
              }}
              disabled={isDemoLoading}
              startIcon={<EmojiEventsIcon />}
            >
              {isDemoLoading ? <CircularProgress size={24} /> : 'Try Demo'}
            </Button>

            {/* Sign Up Link */}
            <Box sx={{ textAlign: 'center', mt: 3 }}>
              <Typography variant="body2" color="textSecondary">
                Don't have an account?{' '}
                <Link
                  to="/signup"
                  style={{
                    color: '#667eea',
                    textDecoration: 'none',
                    fontWeight: 700,
                    transition: 'color 0.3s ease'
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#764ba2')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = '#667eea')}
                >
                  Create Account
                </Link>
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default LoginPage;
