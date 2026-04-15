import React from 'react';
import { AppBar, Toolbar, Button, Typography, Box } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';

export const NavigationBar: React.FC = () => {
  const location = useLocation();

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          点数計算アプリ
        </Typography>
        <Box>
          <Button 
            color="inherit" 
            component={Link} 
            to="/" 
            disabled={location.pathname === '/'}
          >
            ホーム
          </Button>
          <Button 
            color="inherit" 
            component={Link} 
            to="/setting" 
            disabled={location.pathname === '/setting'}
          >
            設定
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};
