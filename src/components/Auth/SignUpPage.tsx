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
  Stack,
  InputAdornment,
  keyframes,
  LinearProgress
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import { useAuth } from '@/contexts/AuthContext';
import LuggageIcon from '@mui/icons-material/Luggage';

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

const SignUpPage: React.FC = () => {
  const navigate = useNavigate();
  const { signup } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState<'weak' | 'fair' | 'good' | 'strong' | null>(null);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const validatePassword = (password: string) => {
    if (password.length < 6) setPasswordStrength('weak');
    else if (password.length < 8) setPasswordStrength('fair');
    else if (/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) setPasswordStrength('strong');
    else setPasswordStrength('good');
  };

  const getPasswordStrengthPercentage = () => {
    switch (passwordStrength) {
      case 'weak': return 25;
      case 'fair': return 50;
      case 'good': return 75;
      case 'strong': return 100;
      default: return 0;
    }
  };

  const getPasswordStrengthColor = (): 'error' | 'warning' | 'info' | 'success' => {
    switch (passwordStrength) {
      case 'weak': return 'error';
      case 'fair': return 'warning';
      case 'good': return 'info';
      case 'strong': return 'success';
      default: return 'info';
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (name === 'password') {
      validatePassword(value);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      setError('All fields are required');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setIsLoading(true);

    try {
      const result = await signup(formData.email, formData.password, formData.name);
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

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
        padding: 2,
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          width: '400px',
          height: '400px',
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '50%',
          top: '-50px',
          right: '-50px',
          animation: `${float} 6s ease-in-out infinite`
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          width: '300px',
          height: '300px',
          background: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '50%',
          bottom: '-30px',
          left: '-30px',
          animation: `${float} 8s ease-in-out infinite`
        }
      }}
    >
      <Container maxWidth="sm" sx={{ position: 'relative', zIndex: 1 }}>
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
              Create Your Account 🎒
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
              Join thousands of smart travelers and start packing efficiently
            </Typography>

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

            <Box component="form" onSubmit={handleSignUp}>
              <TextField
                fullWidth
                label="Full Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                onFocus={() => setFocusedField('name')}
                onBlur={() => setFocusedField(null)}
                margin="normal"
                variant="outlined"
                disabled={isLoading}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonIcon
                        sx={{
                          color: focusedField === 'name' ? '#667eea' : '#bbb',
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

              <TextField
                fullWidth
                label="Email Address"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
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
                  }
                }}
              />

              <TextField
                fullWidth
                label="Password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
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

              {formData.password && (
                <Box sx={{ mt: 2, mb: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Typography variant="caption" sx={{ fontWeight: 600, color: '#666' }}>
                      Password Strength
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        fontWeight: 700,
                        color: getPasswordStrengthColor() === 'error' ? '#d32f2f' :
                               getPasswordStrengthColor() === 'warning' ? '#f57c00' :
                               getPasswordStrengthColor() === 'info' ? '#1976d2' : '#388e3c',
                        textTransform: 'capitalize'
                      }}
                    >
                      {passwordStrength}
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={getPasswordStrengthPercentage()}
                    sx={{
                      borderRadius: 2,
                      height: 6,
                      backgroundColor: '#e0e0e0',
                      '& .MuiLinearProgress-bar': {
                        borderRadius: 2,
                        background: getPasswordStrengthColor() === 'error' ? 'linear-gradient(90deg, #d32f2f, #f48fb1)' :
                                   getPasswordStrengthColor() === 'warning' ? 'linear-gradient(90deg, #f57c00, #ffb74d)' :
                                   getPasswordStrengthColor() === 'info' ? 'linear-gradient(90deg, #1976d2, #64b5f6)' :
                                   'linear-gradient(90deg, #388e3c, #81c784)'
                      }
                    }}
                  />
                </Box>
              )}

              <TextField
                fullWidth
                label="Confirm Password"
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange}
                onFocus={() => setFocusedField('confirmPassword')}
                onBlur={() => setFocusedField(null)}
                margin="normal"
                variant="outlined"
                disabled={isLoading}
                required
                error={formData.confirmPassword.length > 0 && formData.password !== formData.confirmPassword}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon
                        sx={{
                          color: focusedField === 'confirmPassword' ? '#667eea' : '#bbb',
                          transition: 'color 0.3s ease'
                        }}
                      />
                    </InputAdornment>
                  ),
                  endAdornment: formData.confirmPassword.length > 0 && (
                    <InputAdornment position="end">
                      {formData.password === formData.confirmPassword ? (
                        <CheckCircleIcon sx={{ color: '#388e3c' }} />
                      ) : (
                        <ErrorIcon sx={{ color: '#d32f2f' }} />
                      )}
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
                  'Create Account'
                )}
              </Button>
            </Box>

            <Box sx={{ textAlign: 'center', mt: 3 }}>
              <Typography variant="body2" color="textSecondary">
                Already have an account?{' '}
                <Link
                  to="/login"
                  style={{
                    color: '#667eea',
                    textDecoration: 'none',
                    fontWeight: 700,
                    transition: 'color 0.3s ease'
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#764ba2')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = '#667eea')}
                >
                  Login Now
                </Link>
              </Typography>
            </Box>

            <Box
              sx={{
                mt: 4,
                p: 3,
                backgroundColor: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)',
                borderRadius: 2,
                border: '2px solid rgba(102, 126, 234, 0.2)',
                backdropFilter: 'blur(10px)'
              }}
            >
              <Typography
                variant="subtitle2"
                sx={{
                  fontWeight: 700,
                  mb: 1.5,
                  color: '#667eea',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.5
                }}
              >
                <span>🔐</span> Password Requirements
              </Typography>
              <Stack spacing={1}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CheckCircleIcon sx={{ fontSize: 18, color: '#667eea' }} />
                  <Typography variant="caption" sx={{ color: '#666' }}>
                    At least 6 characters long
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box
                    sx={{
                      width: 18,
                      height: 18,
                      borderRadius: '50%',
                      border: '2px solid #ddd',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#999',
                      fontSize: '12px'
                    }}
                  >
                    ✓
                  </Box>
                  <Typography variant="caption" sx={{ color: '#666' }}>
                    Mix of uppercase and lowercase (recommended)
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box
                    sx={{
                      width: 18,
                      height: 18,
                      borderRadius: '50%',
                      border: '2px solid #ddd',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#999',
                      fontSize: '12px'
                    }}
                  >
                    ✓
                  </Box>
                  <Typography variant="caption" sx={{ color: '#666' }}>
                    Include numbers for stronger security
                  </Typography>
                </Box>
              </Stack>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default SignUpPage;
