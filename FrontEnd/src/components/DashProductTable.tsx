import {
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Button,
  Box,
  Typography,
  Chip,
  useTheme,
  Grid,
  LinearProgress
} from '@mui/material';
import { TrendingUp, ArrowForward } from '@mui/icons-material';
import { useNavigate } from "react-router-dom";

// const getStatusChip = (quantity: number) => {
//     const status = quantity > 20 ? 'In Stock' : quantity > 0 ? 'Low Stock' : 'Out of Stock';
//     const color = quantity > 20 ? 'success' : quantity > 0 ? 'warning' : 'error';
//     return (
//       <Chip label={status} color={color} size="small"sx={{ fontWeight: 500,minWidth: 100}}/>
//     );
// };



const getEnhancedStatusChip = (quantity:any) => {
  const status = quantity > 10 ? 'In Stock' : 
                quantity > 5 ? 'Low Stock' : 'Very Low';
  const color = quantity > 10 ? 'success' : 
               quantity > 5 ? 'warning' : 'error';
  
  return (
    <Chip 
      label={status}
      color={color}
      size="small"
      sx={{
        fontWeight: 600,
        px: 1,
        borderRadius: 1
      }}
    />
  );
};







const DashProductTable = ({ topProducts }: { topProducts: any[] }) => {
    const navigate = useNavigate();
    const theme = useTheme();

  return (
    <>
        {/* <Grid size={{xs:12,lg:8}} sx={{
      backgroundColor: theme.palette.secondary.light,
      borderRadius: 4,
      p: 3,
      boxShadow: 1,
     
    }}>
      <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, textAlign: 'center' }}>
        Top 5 Products
      </Typography>
      
      <TableContainer 
        component={Paper} 
        sx={{ 
          mt: 2,
          width: '100%',
          overflowX: 'auto',
          boxShadow: 3,
          borderRadius:4
        }}
      >
        <Table sx={{ minWidth: 300 }}>
          <TableHead sx={{ bgcolor: theme.palette.grey[100] }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 600 }}>Product Name</TableCell>
              <TableCell align="center" sx={{ fontWeight: 600 }}>Quantity</TableCell>
              <TableCell align="center" sx={{ fontWeight: 600 }}>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {topProducts.map((product) => (
              <TableRow 
                key={product.id}
                hover
                sx={{ '&:last-child td': { borderBottom: 0 } }}
              >
                <TableCell sx={{ fontWeight: 500 }}>{product.name}</TableCell>
                <TableCell align="center">{product.quantity}</TableCell>
                <TableCell align="center">
                  {getStatusChip(product.quantity)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Box sx={{ 
        mt: 3,
        textAlign: 'center',
        width: '100%'
      }}>
        <Button
          variant="contained"
          color="primary"
          size="large"
          sx={{
            px: 4,
            py: 1.5,
            fontSize: '1rem',
            borderRadius: 4,
          }}
          onClick={() => navigate("/products")}
        >
          View All Products
        </Button>
      </Box>
    </Grid> */}










<Grid size={{xs:12,lg:8}} sx={{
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
      <TrendingUp color="primary" />
      Top 5 Products
    </Typography>
    <Chip 
      label={`Total: ${topProducts.length}`} 
      color="primary" 
      variant="outlined"
    />
  </Box>
  
  <TableContainer 
    component={Paper} 
    sx={{ 
      width: '100%',
      overflowX: 'auto',
      borderRadius: 3,
      boxShadow: 'none',
      border: `1px solid ${theme.palette.divider}`,
      background: 'transparent'
    }}
  >
    <Table sx={{ 
      minWidth: 650,
      '& .MuiTableCell-root': {
        py: 2
      }
    }}>
      <TableHead sx={{ 
        bgcolor: theme.palette.grey[100],
        '& .MuiTableCell-root': {
          fontWeight: 700,
          color: theme.palette.text.primary
        }
      }}>
        <TableRow>
          <TableCell>Product</TableCell>
          <TableCell align="center">Stock Level</TableCell>
          <TableCell align="center">Status</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {topProducts.map((product) => (
          <TableRow 
            key={product.id}
            hover
            sx={{ 
              '&:last-child td': { borderBottom: 0 },
              '&:hover': {
                backgroundColor: theme.palette.action.hover
              }
            }}
          >
            <TableCell sx={{ fontWeight: 500 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                {/* <Avatar 
                  src={product.image} 
                  alt={product.name}
                  sx={{ width: 40, height: 40 }}
                >
                  {product.name.charAt(0)}
                </Avatar> */}
                {product.name}
              </Box>
            </TableCell>
            <TableCell align="center">
              <LinearProgress 
                variant="determinate" 
                value={Math.min(100, (product.quantity / 20) * 100)}
                sx={{ 
                  height: 8,
                  borderRadius: 4,
                  '& .MuiLinearProgress-bar': {
                    backgroundColor: 
                      product.quantity > 10 ? theme.palette.success.main :
                      product.quantity > 5 ? theme.palette.warning.main :
                      theme.palette.error.main
                  }
                }}
              />
              <Typography variant="body2" sx={{ mt: 1 }}>
                {product.quantity} units
              </Typography>
            </TableCell>
            <TableCell align="center">
              {getEnhancedStatusChip(product.quantity)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </TableContainer>

  <Box sx={{ 
    mt: 4,
    textAlign: 'center'
  }}>
    <Button
      variant="outlined"
      color="primary"
      size="large"
      endIcon={<ArrowForward />}
      onClick={() => navigate("/products")}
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
      View All Products
    </Button>
  </Box>
</Grid>






    </>
  );
};
export default DashProductTable;