import { 
  Card, 
  CardContent, 
  Typography, 
  Button, 
  Box, 
  List, 
  ListItem, 
  ListItemText, 
  useTheme,
  Chip,
  Paper,
  Avatar,
  Grid
} from '@mui/material';
import {
  History,
  Remove,
  Add,
  AccessTime,
  ArrowForward
} from '@mui/icons-material';
import { useNavigate } from "react-router-dom";

interface StockHistory {
  id: number;
  quantity: number;
  changeType: "Sold" | "Damaged" | "Returned";
  date: string;
  product: {
    name: string;
    sku:string;
  };
}


interface Props {
  history: StockHistory[];
}

const RecentStockActions = ({ history }: Props) => {
    const navigate = useNavigate();
    const theme = useTheme();
  return (  
    //  <Grid size={{xs:12}} sx={{
    //   backgroundColor: theme.palette.secondary.light,
    //   borderRadius: 4,
    //   p: 3,
    //   boxShadow: 1
    // }}>
    //   <Card sx={{
    //     width: '100%',
    //     maxWidth: { xs: '100%', sm: 800 },
    //     bgcolor: 'background.paper',
    //     borderRadius: 4,
    //     mx: 'auto', height: '100%', flex: 1 
    //   }}>
    //     <CardContent>
    //       <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
    //         Recent Stock Actions
    //       </Typography>
          
    //       <List sx={{ width: '100%' }}>
    //         {history.map((entry) => (
    //           <ListItem 
    //             key={entry.id} 
    //             sx={{
    //               py: 1,
    //               borderBottom: `1px solid ${theme.palette.divider}`,
    //               '&:last-child': { borderBottom: 'none' }
    //             }}
    //           >
    //             <ListItemText
    //               primary={
    //                 <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
    //                   <Typography component="span" sx={{ fontWeight: 500 }}>
    //                     {entry.quantity} × {entry.product.name}
    //                   </Typography>
    //                   <Typography component="span" color="text.secondary">
    //                     ({entry.product.sku})
    //                   </Typography>
    //                   <Typography 
    //                     component="span" 
    //                     sx={{ 
    //                       ml: 'auto',
    //                       color: entry.changeType === 'Sold' ? 
    //                         theme.palette.success.main : 
    //                         theme.palette.error.main,
    //                       fontWeight: 500
    //                     }}
    //                   >
    //                     {entry.changeType}
    //                   </Typography>
    //                 </Box>
    //               }
    //               secondary={
    //                 new Date(entry.date).toLocaleString("en-IN", {
    //                   day: 'numeric',
    //                   month: 'short',
    //                   year: 'numeric',
    //                   hour: '2-digit',
    //                   minute: '2-digit'
    //                 })
    //               }
    //             />
    //           </ListItem>
    //         ))}
    //       </List>
    //     </CardContent>
    //   </Card>

    //   <Box sx={{ mt: 3, textAlign: 'center' }}>
    //     <Button
    //       variant="contained"
    //       color="primary"
    //       size="large"
          
    //       sx={{
    //         px: 4,
    //         py: 1.5,
    //         fontSize: '1rem',borderRadius: 4,
    //       }}
    //       onClick={() => navigate("/addStockHistory")}
    //     >
    //       Add Stock History
    //     </Button>
    //   </Box>
    // </Grid>












    <Grid   size={{xs:12}} sx={{
  backgroundColor: 'background.paper',
  borderRadius: 4,
  p: 3,
  boxShadow: 3,
  border: `1px solid ${theme.palette.divider}`,
  transition: 'all 0.3s ease',
  '&:hover': {
    boxShadow: 6
  }
}}>
  <Box sx={{ 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    mb: 3
  }}>
    <Typography variant="h5" sx={{ 
      fontWeight: 700,
      color: 'primary.main',
      display: 'flex',
      alignItems: 'center',
      gap: 1
    }}>
      <History color="primary" />
      Recent Stock Actions
    </Typography>
    <Chip 
      label={`Latest ${history.length} Actions`} 
      color="primary" 
      variant="outlined"
    />
  </Box>
  
  <Paper sx={{
    width: '100%',
    overflow: 'hidden',
    borderRadius: 3,
    boxShadow: 'none',
    border: `1px solid ${theme.palette.divider}`,
    background: 'transparent'
  }}>
    <List sx={{ width: '100%' }}>
      {history.map((entry) => (
        <ListItem 
          key={entry.id} 
          sx={{
            py: 2,
            px: 3,
            borderBottom: `1px solid ${theme.palette.divider}`,
            '&:last-child': { borderBottom: 'none' },
            '&:hover': {
              backgroundColor: theme.palette.action.hover
            },
            transition: 'background-color 0.2s ease'
          }}
        >
          <Box sx={{ 
            display: 'flex', 
            alignItems: 'center',
            gap: 2,
            width: '100%'
          }}>

            
            <Box sx={{ flex: 1 }}>
              <Box sx={{ 
                display: 'flex', 
                flexWrap: 'wrap', 
                alignItems: 'center',
                gap: 1,
                mb: 0.5
              }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                  {entry.product.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {entry.product.sku}
                </Typography>
                <Box sx={{ ml: 'auto', display: 'flex', alignItems: 'center' }}>
                  <Typography 
                    variant="subtitle1"
                    sx={{ 
                      fontWeight: 600,
                      color: entry.changeType === 'Sold' ? 
                        theme.palette.success.main : 
                        theme.palette.error.main
                    }}
                  >
                    {entry.changeType === 'Sold' ? '-' : '-'}{entry.quantity}
                  </Typography>
                </Box>
              </Box>
              
              <Box sx={{ 
                display: 'flex', 
                alignItems: 'center',
                gap: 1
              }}>
                <AccessTime fontSize="small" color="action" />
                <Typography variant="body2" color="text.secondary">
                  {new Date(entry.date).toLocaleString("en-IN", {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </Typography>
              </Box>
            </Box>
          </Box>
        </ListItem>
      ))}
    </List>
  </Paper>

  <Box sx={{ 
    mt: 4,
    textAlign: 'center'
  }}>
    <Button
      variant="outlined"
      color="primary"
      size="large"
      endIcon={<ArrowForward />}
      onClick={() => navigate("/addStockHistory")}
      sx={{
        px: 6,
        py: 1.5,
        fontSize: '1rem',
        borderRadius: 4,
        borderWidth: 2,
        '&:hover': {
          borderWidth: 2,
          backgroundColor: 'primary.main',
          color: 'white'
        }
      }}
    >
      Add New Transaction
    </Button>
  </Box>
</Grid>


















  );
};

export default RecentStockActions;
