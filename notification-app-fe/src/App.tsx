import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Container, Box, CircularProgress } from '@mui/material';
import { AllNotifications } from './pages/AllNotifications';
import { PriorityInbox } from './pages/PriorityInbox';
import { Log } from './utils/logger';
import { runCompleteAuthSetup } from './api/auth';

const Navigation = () => {
  const location = useLocation();

  return (
    <AppBar position="static" color="primary">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
          Notifications
        </Typography>
        <Box>
          <Button
            color="inherit"
            component={Link}
            to="/"
            sx={{
              mr: 2,
              borderBottom: location.pathname === '/' ? '2px solid white' : 'none',
              borderRadius: 0
            }}
          >
            All Notifications
          </Button>
          <Button
            color="inherit"
            component={Link}
            to="/priority"
            sx={{
              borderBottom: location.pathname === '/priority' ? '2px solid white' : 'none',
              borderRadius: 0
            }}
          >
            Priority Inbox
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default function App() {
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    let ignore = false;
    const init = async () => {
      localStorage.removeItem('access_token');
      const success = await runCompleteAuthSetup();
      if (!ignore) {
        setAuthReady(true);
      }
    };
    init();
    return () => { ignore = true; };
  }, []);

  if (!authReady) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', flexDirection: 'column', gap: 2 }}>
        <CircularProgress />
        <Typography>Authenticating...</Typography>
      </Box>
    );
  }

  return (
    <BrowserRouter>
      <Box sx={{ minHeight: '100vh', bgcolor: '#f5f5f5' }}>
        <Navigation />
        <Container sx={{ mt: 4 }}>
          <Routes>
            <Route path="/" element={<AllNotifications />} />
            <Route path="/priority" element={<PriorityInbox />} />
          </Routes>
        </Container>
      </Box>
    </BrowserRouter>
  );
}
