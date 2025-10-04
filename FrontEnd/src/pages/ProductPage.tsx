import { useEffect, useState } from "react";
import { Box, Typography, Button, useMediaQuery, useTheme } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import ProductTable from "../components/ProductTable";
import ProductFormModal from "../components/productFormModal";
import { addStockEntry, fetchAllProducts, fetchAllSuppliers } from "../services/allApi";
import StockEntry from "../components/StockEntry";

const ProductsPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [products, setProducts] = useState<any[]>([]);
  const [open, setOpen] = useState(false);

  const getProducts = async () => {
    const {data: { products },} = await fetchAllProducts();
    setProducts(products);
  };

  const [suppliers, setSuppliers] = useState([]);

  const getSuppliers = async () => {
    const { data } = await fetchAllSuppliers();

    setSuppliers(data);
  };

  useEffect(() => {
    getProducts();
    getSuppliers();
  }, []);


    const handleAddStock = async (entry: {
    productId: number;
    quantityAdded: number;
    note: string;
  }) => {
    try {
      await addStockEntry(entry);
      alert("Stock added!");
      getProducts(); // optional: refresh product stock data
    } catch (err) {
      console.error("Failed to add stock", err);
    }
  };

  return (
    // <Box sx={{ p: 4 }}>
    //   <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
    //     <Typography variant="h5">Product Management</Typography>
    //     <Button
    //       variant="contained"
    //       startIcon={<AddIcon />}
    //       onClick={() => setOpen(true)}
    //     >
    //       Add Product
    //     </Button>
    //   </Box>

    //   <ProductTable
    //     products={products}
    //     suppliers={suppliers}
    //     refresh={getProducts}
    //   />
    //    <StockEntry products={products} onAdd={handleAddStock} />

    //   <ProductFormModal
    //     open={open}
    //     handleClose={() => setOpen(false)}
    //     suppliers={suppliers}
    //     refresh={getProducts}
    //   />  
    // </Box>






        <Box sx={{ 
      p: { xs: 2, sm: 3, md: 4 },
      backgroundColor: 'background.default',
      minHeight: '100vh'
    }}>
      {/* Header Section */}
      <Box sx={{ 
        display: 'flex', 
        flexDirection: { xs: 'column', sm: 'row' },
        justifyContent: 'space-between',
        alignItems: { xs: 'flex-start', sm: 'center' },
        mb: 4,
        gap: 2
      }}>
        <Typography 
          variant="h4" 
          sx={{ 
            fontWeight: 600,
            color: "white"
          }}
        >
          Product Management
        </Typography>
        
        <Button
          variant="contained"
          startIcon={!isMobile && <AddIcon />}
          onClick={() => setOpen(true)}
          sx={{
            px: 4,
            py: 1.5,
            fontSize: '1rem',
            borderRadius: 4,
            width: { xs: '100%', sm: 'auto' }
          }}
        >
          {isMobile ? 'Add' : 'Add Product'}
        </Button>
      </Box>

      {/* Main Content */}
      <Box sx={{
        backgroundColor: 'background.paper',
        borderRadius: 4,
        boxShadow: 1,
        overflow: 'hidden',
        mb: 4
      }}>
        <ProductTable
          products={products}
          suppliers={suppliers}
          refresh={getProducts}
        />
      </Box>

      {/* Stock Entry Section */}
      <Box sx={{
        backgroundColor: 'background.paper',
        borderRadius: 4,
        boxShadow: 1,
        p: 3
      }}>
        <StockEntry 
          products={products} 
          onAdd={handleAddStock} 
        />
      </Box>

      {/* Modal */}
      <ProductFormModal
        open={open}
        handleClose={() => setOpen(false)}
        suppliers={suppliers}
        refresh={getProducts}
      />
    </Box>
  );
};

export default ProductsPage;
