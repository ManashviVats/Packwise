import { useEffect, useState } from 'react';
import { Box, CircularProgress, CssBaseline, ThemeProvider, Typography } from '@mui/material';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from '@/store/store';
import { initializeDatabase } from '@/services/database';
import { theme } from '@/styles/theme';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import LandingPage from '@/components/Auth/LandingPage';
import LoginPage from '@/components/Auth/LoginPage';
import SignUpPage from '@/components/Auth/SignUpPage';
import AirlineSelector from '@/components/TripSetup/AirlineSelector';
import DestinationTierSelector from '@/components/TripSetup/DestinationTierSelector';
import ItemInputScreen from '@/components/ItemInput/ItemInputScreen';
import RecommendationsScreen from '@/components/Recommendations/RecommendationsScreen';
import Header from '@/components/shared/Header';

function AppContent() {
  const [dbInitialized, setDbInitialized] = useState(false);
  const [initError, setInitError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { isAuthenticated, isLoading: authLoading } = useAuth();

  useEffect(() => {
    console.log('🚀 [APP] AppContent mounted');
    console.log('🔐 [APP] Auth Status:', { isAuthenticated, authLoading });

    const initDB = async () => {
      try {
        console.log('� [DB] Starting database initialization...');
        const startTime = performance.now();
        await initializeDatabase();
        const endTime = performance.now();
        console.log(`✅ [DB] Database initialized successfully in ${(endTime - startTime).toFixed(2)}ms`);
        setDbInitialized(true);
      } catch (err) {
        const errorMsg = err instanceof Error ? err.message : String(err);
        console.error('❌ [DB] Database initialization error:', errorMsg);
        console.error('❌ [DB] Error stack:', err);
        setInitError(errorMsg);
      } finally {
        setIsLoading(false);
        console.log('✅ [APP] App initialization complete');
      }
    };

    initDB();
  }, []);

  // Log auth state changes
  useEffect(() => {
    console.log('🔐 [AUTH] State changed:', { isAuthenticated, authLoading });
  }, [isAuthenticated, authLoading]);

  // Wait for both auth and DB to load
  if (isLoading || authLoading) {
    console.log('⏳ [APP] Loading state:', { isLoading, authLoading });
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '100vh',
            flexDirection: 'column',
            gap: 3,
            background: 'linear-gradient(180deg, hsl(210, 50%, 98%), hsl(210, 45%, 94%))',
          backgroundImage: `
            url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23667eea' fill-opacity='0.04'%3E%3Cpath d='M0 0h40v40H0V0zm40 40h40v40H40V40z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E"),
            linear-gradient(180deg, hsl(210, 50%, 98%), hsl(210, 45%, 94%))
          `,
            position: 'relative',
            overflow: 'hidden',
            '&::before': {
              content: '""',
              position: 'absolute',
              width: '400px',
              height: '400px',
              background: 'radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 70%)',
              borderRadius: '50%',
              top: '-100px',
              left: '-100px',
              animation: 'pulse 3s ease-in-out infinite'
            },
            '@keyframes pulse': {
              '0%, 100%': { transform: 'scale(1)', opacity: 0.5 },
              '50%': { transform: 'scale(1.1)', opacity: 0.8 }
            }
          }}
        >
          <Box
            sx={{
              position: 'relative',
              zIndex: 1,
              textAlign: 'center'
            }}
          >
            <CircularProgress 
              size={70} 
              thickness={4}
              sx={{
                color: 'white',
                filter: 'drop-shadow(0 4px 12px rgba(0, 0, 0, 0.3))'
              }}
            />
            <Typography 
              variant="h5" 
              sx={{ 
                mt: 3,
                color: 'white',
                fontWeight: 700,
                letterSpacing: '-0.5px',
                textShadow: '0 2px 8px rgba(0, 0, 0, 0.3)'
              }}
            >
              Loading PackWise...
            </Typography>
            <Typography 
              variant="body2" 
              sx={{ 
                mt: 1,
                color: 'rgba(255, 255, 255, 0.8)',
                fontWeight: 500
              }}
            >
              Preparing your smart packing experience
            </Typography>
          </Box>
        </Box>
      </ThemeProvider>
    );
  }

  if (initError) {
    console.error('💥 [APP] Fatal init error displayed to user:', initError);
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          minHeight="100vh"
          flexDirection="column"
          gap={2}
          p={2}
        >
          <Typography variant="h5" color="error">
            ❌ Error Loading App
          </Typography>
          <Typography color="error">
            {initError}
          </Typography>
          <Typography variant="body2" sx={{ mt: 2 }}>
            Check browser console (F12) for more details
          </Typography>
        </Box>
      </ThemeProvider>
    );
  }

  if (!dbInitialized && isAuthenticated) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          minHeight="100vh"
          flexDirection="column"
          gap={2}
        >
          <Typography color="error">Database failed to initialize</Typography>
        </Box>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router future={{ v7_relativeSplatPath: true, v7_startTransition: true }}>
        <Box sx={{ 
          minHeight: '100vh', 
          backgroundColor: theme.palette.background.default 
        }}>
          {isAuthenticated && <Header />}
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={isAuthenticated ? <Navigate to="/airline" replace /> : <LandingPage />} />
            <Route path="/login" element={isAuthenticated ? <Navigate to="/airline" replace /> : <LoginPage />} />
            <Route path="/signup" element={isAuthenticated ? <Navigate to="/airline" replace /> : <SignUpPage />} />

            {/* Protected Routes */}
            {isAuthenticated ? (
              <>
                <Route path="/airline" element={<AirlineSelector />} />
                <Route path="/destination" element={<DestinationTierSelector />} />
                <Route path="/items" element={<ItemInputScreen />} />
                <Route path="/recommendations" element={<RecommendationsScreen />} />
                <Route path="*" element={<Navigate to="/airline" replace />} />
              </>
            ) : (
              <Route path="*" element={<Navigate to="/" replace />} />
            )}
          </Routes>
        </Box>
      </Router>
    </ThemeProvider>
  );
}

function App() {
  return (
    <Provider store={store}>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Provider>
  );
}

export default App;
