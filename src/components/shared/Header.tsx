import React from 'react';
import { AppBar, Box, Toolbar, Typography, Button, IconButton, Menu, MenuItem, keyframes } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import HomeIcon from '@mui/icons-material/Home';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import LogoutIcon from '@mui/icons-material/Logout';
import { useAuth } from '@/contexts/AuthContext';
import PackWiseLogo from './PackWiseLogo';

const slideDown = keyframes`
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const Header: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout, isAuthenticated } = useAuth();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const showBackButton = location.pathname !== '/airline' && location.pathname !== '/' && isAuthenticated;
  const showAuthUI = isAuthenticated && location.pathname !== '/login' && location.pathname !== '/signup';

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleMenuClose();
    logout();
    navigate('/login');
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: 'rgba(255, 255, 255, 0.8)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        border: '1px solid rgba(255, 255, 255, 0.5)',
        borderTop: 'none',
        boxShadow: '0 8px 32px hsla(210, 70%, 50%, 0.12)',
        color: 'text.primary',
        animation: `${slideDown} 0.6s ease-out`,
        position: 'relative',
        '&::after': {
          content: '""',
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '2px',
          background: 'linear-gradient(90deg, hsl(210, 70%, 50%), hsl(225, 60%, 65%))',
          opacity: 0.3
        }
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {showBackButton && (
            <IconButton
              size="small"
              onClick={() => navigate(-1)}
              sx={{
                mr: 1,
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                '&:hover': {
                  backgroundColor: 'hsla(210, 70%, 50%, 0.08)',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 4px 12px hsla(210, 70%, 50%, 0.12)'
                }
              }}
            >
              <ArrowBackIcon />
            </IconButton>
          )}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              padding: '6px 12px',
              borderRadius: 2,
              '&:hover': {
                transform: 'scale(1.05)',
                background: 'rgba(102, 126, 234, 0.08)'
              }
            }}
            onClick={() => navigate('/airline')}
          >
            <PackWiseLogo size={36} />
            <Typography
              variant="h5"
              sx={{
                fontWeight: 900,
                letterSpacing: '-0.5px',
                background: 'linear-gradient(135deg, #1D5893 0%, #28A745 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontFamily: '"Inter", "Roboto", sans-serif'
              }}
            >
              PackWise
            </Typography>
          </Box>
        </Box>

        {showAuthUI && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Button
              startIcon={<HomeIcon />}
              onClick={() => navigate('/airline')}
              sx={{
                color: 'text.primary',
                textTransform: 'none',
                fontWeight: 600,
                transition: 'all 0.3s ease',
                borderRadius: 2,
                '&:hover': {
                  backgroundColor: 'rgba(102, 126, 234, 0.08)',
                  color: '#667eea'
                }
              }}
            >
              New Trip
            </Button>

            <Box
              sx={{
                width: 1,
                height: 40,
                backgroundColor: 'rgba(102, 126, 234, 0.1)',
                borderRadius: 1
              }}
            />

            <Box sx={{ position: 'relative' }}>
              <IconButton
                onClick={handleMenuOpen}
                sx={{
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: 'rgba(102, 126, 234, 0.1)'
                  }
                }}
                title={user?.email}
              >
                <AccountCircleIcon
                  sx={{
                    fontSize: 28,
                    color: '#667eea'
                  }}
                />
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
                sx={{
                  '& .MuiPaper-root': {
                    borderRadius: 2,
                    marginTop: 1,
                    boxShadow: '0 10px 40px rgba(102, 126, 234, 0.2)',
                    minWidth: 250
                  }
                }}
              >
                <MenuItem disabled sx={{ cursor: 'default' }}>
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 700, color: '#333' }}>
                      {user?.name}
                    </Typography>
                    <Typography
                      variant="caption"
                      color="textSecondary"
                      sx={{ display: 'block', mt: 0.5 }}
                    >
                      {user?.email}
                    </Typography>
                  </Box>
                </MenuItem>
                <MenuItem
                  onClick={handleLogout}
                  sx={{
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      backgroundColor: 'rgba(102, 126, 234, 0.08)',
                      color: '#667eea'
                    }
                  }}
                >
                  <LogoutIcon sx={{ mr: 1, fontSize: 20 }} />
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    Logout
                  </Typography>
                </MenuItem>
              </Menu>
            </Box>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Header;
