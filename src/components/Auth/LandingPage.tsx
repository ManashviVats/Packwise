import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Button,
  Card,
  CardContent,
  Grid,
  keyframes
} from '@mui/material';
import LuggageIcon from '@mui/icons-material/Luggage';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import TravelExploreIcon from '@mui/icons-material/TravelExplore';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { TravelGraphics, FloatingGraphic } from '../shared/TravelGraphics';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import SecurityIcon from '@mui/icons-material/Security';
import PackWiseLogo from '../shared/PackWiseLogo';

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
`;

const LandingPage = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: SmartToyIcon,
      title: 'AI-Powered Recommendations',
      description: 'Get smart packing suggestions based on your destination and trip type'
    },
    {
      icon: TravelExploreIcon,
      title: 'Destination Intelligence',
      description: 'Learn climate, culture tips, and packing requirements for any destination'
    },
    {
      icon: TrendingUpIcon,
      title: 'Weight Optimization',
      description: 'Never exceed baggage limits with our intelligent weight management'
    },
    {
      icon: CheckCircleOutlineIcon,
      title: 'Smart Checklists',
      description: 'Interactive packing lists that adapt to your needs and preferences'
    },
    {
      icon: SecurityIcon,
      title: 'Privacy First',
      description: 'Your data is secure and never shared with third parties'
    },
    {
      icon: LuggageIcon,
      title: 'Travel Ready',
      description: 'Pack with confidence knowing you have everything you need'
    }
  ];

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(180deg, #E0F7FA 0%, #26C6DA 50%, #00897B 100%)',
        backgroundImage: `
          url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2300BCD4' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E"),
          linear-gradient(180deg, #E0F7FA 0%, #26C6DA 50%, #00897B 100%)
        `,
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          width: '900px',
          height: '900px',
          background: 'radial-gradient(circle, rgba(0, 188, 212, 0.25) 0%, transparent 70%)',
          borderRadius: '50%',
          top: '-350px',
          left: '-350px',
          animation: `${float} 25s ease-in-out infinite`,
          boxShadow: '0 0 100px rgba(38, 198, 218, 0.4)'
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          width: '700px',
          height: '700px',
          background: 'radial-gradient(circle, rgba(0, 137, 123, 0.3) 0%, transparent 70%)',
          borderRadius: '50%',
          bottom: '-250px',
          right: '-250px',
          animation: `${float} 28s ease-in-out infinite reverse`,
          boxShadow: '0 0 80px rgba(0, 150, 136, 0.45)',
        }
      }}
    >
      {/* Floating Travel Graphics */}
      <Box sx={{ position: 'absolute', top: '10%', right: '5%', zIndex: 0, opacity: 0.6 }}>
        <FloatingGraphic variant="plane" size={120} delay={0} />
      </Box>
      <Box sx={{ position: 'absolute', top: '30%', left: '8%', zIndex: 0, opacity: 0.5 }}>
        <FloatingGraphic variant="luggage" size={100} delay={1} />
      </Box>
      <Box sx={{ position: 'absolute', bottom: '15%', right: '10%', zIndex: 0, opacity: 0.5 }}>
        <FloatingGraphic variant="passport" size={90} delay={2} />
      </Box>
      <Box sx={{ position: 'absolute', top: '60%', left: '5%', zIndex: 0, opacity: 0.4 }}>
        <FloatingGraphic variant="globe" size={110} delay={1.5} />
      </Box>

      {/* Hero Section */}
      <Container
        maxWidth="lg"
        sx={{
          position: 'relative',
          zIndex: 1,
          pt: 8,
          pb: 8
        }}
      >
        <Grid container alignItems="center" spacing={6}>
          {/* Left Side - Content */}
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                animation: `${fadeInUp} 0.8s ease-out`
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.5,
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  '&:hover': { transform: 'scale(1.02)' }
                }}
              >
                <Box
                  sx={{
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 80,
                    height: 80,
                    borderRadius: '50%',
                    background: 'rgba(255, 255, 255, 0.25)',
                    backdropFilter: 'blur(10px)',
                    border: '3px solid rgba(255, 255, 255, 0.4)',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
                    mr: 2
                  }}
                >
                  <PackWiseLogo size={48} animate />
                </Box>
                <Typography
                  variant="h2"
                  sx={{
                    fontWeight: 900,
                    letterSpacing: '-1px',
                    color: 'white',
                    textShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
                    fontFamily: '"Inter", "Roboto", sans-serif'
                  }}
                >
                  PackWise
                </Typography>
              </Box>

              <Typography
                variant="h4"
                sx={{
                  color: 'white',
                  fontWeight: 700,
                  mb: 2,
                  lineHeight: 1.2
                }}
              >
                Pack Smarter, Travel Better
              </Typography>

              <Typography
                variant="h6"
                sx={{
                  color: 'rgba(255, 255, 255, 0.9)',
                  fontWeight: 400,
                  mb: 4,
                  lineHeight: 1.6,
                  fontSize: '1.1rem'
                }}
              >
                Your intelligent packing assistant powered by AI. Never forget what to pack again, and always stay within baggage limits.
              </Typography>

              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Button
                  variant="contained"
                  size="large"
                  onClick={() => navigate('/login')}
                  sx={{
                    background: 'linear-gradient(135deg, hsl(210, 70%, 50%), hsl(225, 60%, 65%))',
                    color: 'white',
                    fontWeight: 700,
                    fontSize: '1rem',
                    padding: '14px 32px',
                    borderRadius: 2,
                    textTransform: 'none',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-3px)',
                      boxShadow: '0 15px 40px rgba(0,0,0,0.3)'
                    }
                  }}
                >
                  Get Started
                </Button>
              </Box>

              {/* Key Features */}
              <Box
                sx={{
                  display: 'flex',
                  gap: 4,
                  mt: 6,
                  flexWrap: 'wrap'
                }}
              >
                <Box>
                  <Typography
                    variant="h4"
                    sx={{
                      color: 'white',
                      fontWeight: 900
                    }}
                  >
                    AI-Powered
                  </Typography>
                  <Typography
                    sx={{
                      color: 'rgba(255, 255, 255, 0.8)',
                      fontWeight: 500
                    }}
                  >
                    Smart Recommendations
                  </Typography>
                </Box>
                <Box>
                  <Typography
                    variant="h4"
                    sx={{
                      color: 'white',
                      fontWeight: 900
                    }}
                  >
                    100% Free
                  </Typography>
                  <Typography
                    sx={{
                      color: 'rgba(255, 255, 255, 0.8)',
                      fontWeight: 500
                    }}
                  >
                    No Hidden Costs
                  </Typography>
                </Box>
                <Box>
                  <Typography
                    variant="h4"
                    sx={{
                      color: 'white',
                      fontWeight: 900
                    }}
                  >
                    Offline Ready
                  </Typography>
                  <Typography
                    sx={{
                      color: 'rgba(255, 255, 255, 0.8)',
                      fontWeight: 500
                    }}
                  >
                    Works Anywhere
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Grid>

          {/* Right Side - Illustration */}
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                animation: `${fadeInUp} 0.8s ease-out 0.2s both`
              }}
            >
              <Box
                sx={{
                  fontSize: '150px',
                  animation: `${float} 4s ease-in-out infinite`,
                  textAlign: 'center'
                }}
              >
                🧳
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* Features Section */}
      <Box
        sx={{
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          padding: '80px 0',
          position: 'relative',
          zIndex: 1,
          marginTop: 4
        }}
      >
        <Container maxWidth="lg">
          <Typography
            variant="h3"
            sx={{
              textAlign: 'center',
              fontWeight: 900,
              mb: 2,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}
          >
            Why Choose PackWise?
          </Typography>

          <Typography
            variant="h6"
            color="textSecondary"
            sx={{
              textAlign: 'center',
              mb: 6,
              maxWidth: '600px',
              margin: '0 auto 60px'
            }}
          >
            We combine AI technology with travel expertise to make packing effortless
          </Typography>

          <Grid container spacing={4}>
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <Grid item xs={12} sm={6} md={4} key={index}>
                  <Card
                    elevation={0}
                    sx={{
                      height: '100%',
                      border: '2px solid #f0f0f0',
                      borderRadius: 3,
                      transition: 'all 0.3s ease',
                      animation: `${fadeInUp} 0.6s ease-out ${0.1 * index}s both`,
                      '&:hover': {
                        transform: 'translateY(-8px)',
                        boxShadow: '0 20px 40px rgba(102, 126, 234, 0.15)',
                        borderColor: '#667eea'
                      }
                    }}
                  >
                    <CardContent sx={{ p: 4, textAlign: 'center' }}>
                      <Box
                        sx={{
                          display: 'flex',
                          justifyContent: 'center',
                          mb: 2
                        }}
                      >
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: 60,
                            height: 60,
                            borderRadius: '50%',
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            color: 'white'
                          }}
                        >
                          <IconComponent sx={{ fontSize: 32 }} />
                        </Box>
                      </Box>

                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 700,
                          mb: 1,
                          color: '#333'
                        }}
                      >
                        {feature.title}
                      </Typography>

                      <Typography
                        variant="body2"
                        color="textSecondary"
                        sx={{
                          lineHeight: 1.6
                        }}
                      >
                        {feature.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Container
        maxWidth="lg"
        sx={{
          position: 'relative',
          zIndex: 1,
          py: 8,
          textAlign: 'center'
        }}
      >
        <Box
          sx={{
            animation: `${fadeInUp} 0.8s ease-out`
          }}
        >
          <Typography
            variant="h3"
            sx={{
              color: 'white',
              fontWeight: 900,
              mb: 2
            }}
          >
            Ready to Pack Smart?
          </Typography>

          <Typography
            variant="h6"
            sx={{
              color: 'rgba(255, 255, 255, 0.9)',
              mb: 4,
              maxWidth: '600px',
              margin: '0 auto 40px'
            }}
          >
            Join thousands of travelers who pack smarter with PackWise
          </Typography>

          <Button
            variant="contained"
            size="large"
            onClick={() => navigate('/login')}
            sx={{
              backgroundColor: 'white',
              color: '#111',
              fontWeight: 700,
              fontSize: '1.1rem',
              padding: '16px 48px',
              borderRadius: 2,
              textTransform: 'none',
              boxShadow: '0 15px 40px rgba(0,0,0,0.3)',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-3px)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.4)'
              }
            }}
          >
            Start Your Journey Now
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default LandingPage;
