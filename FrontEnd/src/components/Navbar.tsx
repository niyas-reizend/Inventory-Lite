import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Button, 
  Box,
} from '@mui/material';
import { Home as HomeIcon, ExitToApp as LogoutIcon } from '@mui/icons-material';import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
       <AppBar 
      position="static" 
      sx={{
        bgcolor: "#096B68",
        margin: 0
      }}
    >
      <Toolbar sx={{ 
        display: 'flex', 
        justifyContent: 'space-between',
        px: { xs: 2, sm: 3 } // Responsive padding
      }}>
        {/* Left: Logo with Home Icon */}
        <Box 
          sx={{ 
            display: 'flex', 
            alignItems: 'center',
            gap: 1,
            cursor: 'pointer'
          }} 
          onClick={() => navigate('/dashboard')}
        >
          <HomeIcon />
          <Typography variant="h6">
            InventoryLite
          </Typography>
        </Box>

        {/* Right: Navigation */}
        <Box sx={{ 
          display: 'flex',
          gap: { xs: 1, sm: 2 } // Responsive spacing
        }}>
          <Button 
            color="inherit"
            onClick={() => navigate('/reports')}
            sx={{ 
              minWidth: 'auto', // Better for mobile
              px: { xs: 1, sm: 2 } // Responsive padding
            }}
          >
            Reports
          </Button>
          
          <Button 
            color="inherit"
            onClick={handleLogout}
            startIcon={<LogoutIcon />}
            sx={{
              ml: { xs: 0, sm: 1 }, // Space between buttons
              minWidth: 'auto',
              px: { xs: 1, sm: 2 }
            }}
          >
            Logout
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
