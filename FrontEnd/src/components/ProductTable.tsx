import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Typography,
  Modal,
  Box,
  TextField,
  MenuItem,
  Grid
} from "@mui/material";
import { deleteProduct, editProduct } from "../services/allApi";

const style = {
  position: "absolute" as const,
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  borderRadius: 2,
  boxShadow: 24,
  p: 4,
};

const ProductTable = ({
  products,
  suppliers,
  refresh,
}: {
  products: any[];
  suppliers: any[];
  refresh: () => void;
}) => {
  const [open, setOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<any | null>(null);

  const handleEdit = (product: any) => {
    setCurrentProduct(product);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setCurrentProduct(null);
  };

  const handleChange = (field: string, value: any) => {
    setCurrentProduct((prev: any) => ({ ...prev, [field]: value }));
  };

  const handleApply = async () => {
    if (!currentProduct) return;

    await editProduct(currentProduct.id, currentProduct);
    handleClose();
    refresh();
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure to delete this product?")) {
      await deleteProduct(id);
      refresh();
    }
  };
  console.log(products);

  return (
    <>
      <TableContainer component={Paper} sx={{ maxHeight: 500 }}>
        <Typography variant="h6" sx={{ m: 2 }}>
          Product List
        </Typography>
        <Table stickyHeader>
          <TableHead sx={{bgcolor:"white"}}>
            <TableRow>
              <TableCell>
                <strong>Name</strong>
              </TableCell>
              <TableCell>
                <strong>SKU</strong>
              </TableCell>
              <TableCell>
                <strong>Category</strong>
              </TableCell>
              <TableCell>
                <strong>Quantity</strong>
              </TableCell>
              <TableCell>
                <strong>Supplier</strong>
              </TableCell>
              <TableCell>
                <strong>Price (₹)</strong>
              </TableCell>
              <TableCell>
                <strong>Actions</strong>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  No products found.
                </TableCell>
              </TableRow>
            ) : (
              products.map((product) => (
                <TableRow key={product.id} hover>
                  <TableCell>{product.name}</TableCell>
                  <TableCell>{product.sku}</TableCell>
                  <TableCell>{product.category}</TableCell>
                  <TableCell>{product.quantity}</TableCell>
                  <TableCell>{product.supplier?.name || "N/A"}</TableCell>
                  <TableCell>₹{product.price}</TableCell>
                  <TableCell>
                    <Button
                      variant="outlined"
                      size="small"
                      onClick={() => handleEdit(product)}
                      sx={{ mr: 1 }}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="outlined"
                      color="error"
                      size="small"
                      onClick={() => handleDelete(product.id)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Edit Modal */}

      {/* <Modal open={open} onClose={handleClose}>
        <Box sx={style}>
          <Typography variant="h6" gutterBottom>
            Edit Product
          </Typography>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleApply(); 
            }}
          >
            <TextField
              fullWidth
              margin="normal"
              label="Name"
              value={currentProduct?.name || ""}
              required
              onChange={(e) => handleChange("name", e.target.value)}
            />
            <TextField
              fullWidth
              margin="normal"
              label="SKU"
              value={currentProduct?.sku || ""}
              required
              onChange={(e) => handleChange("sku", e.target.value)}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Category"
              value={currentProduct?.category || ""}
              required
              onChange={(e) => handleChange("category", e.target.value)}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Quantity"
              type="number"
              value={currentProduct?.quantity || ""}
              required
              onChange={(e) => handleChange("quantity", e.target.value)}
            />
            <TextField
              fullWidth
              select
              margin="normal"
              label="Supplier"
              value={currentProduct?.supplier?.id || ""}
              required
              onChange={(e) =>
                handleChange("supplier", { id: Number(e.target.value) })
              }
            >
              {suppliers.map((supplier) => (
                <MenuItem key={supplier.id} value={supplier.id}>
                  {supplier.name}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              fullWidth
              margin="normal"
              label="Price (₹)"
              type="number"
              value={currentProduct?.price || ""}
              required
              onChange={(e) => handleChange("price", e.target.value)}
            />

            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              sx={{ mt: 2 }}
            >
              Apply
            </Button>
          </form>
        </Box>
      </Modal>  */}



{/* 

<Paper sx={{ 
  width: '100%', 
  overflow: 'hidden',
  borderRadius: 2,
  boxShadow: 1
}}>
  <Box sx={{ 
    p: 2,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: `1px solid`
  }}>
    <Typography variant="h6" sx={{ fontWeight: 600 }}>
      Product List
    </Typography>
  </Box>
  
  <TableContainer sx={{ maxHeight: 500 }}>
    <Table stickyHeader size="small">
      <TableHead>
        <TableRow>
          <TableCell><strong>Name</strong></TableCell>
          <TableCell><strong>SKU</strong></TableCell>
          <TableCell><strong>Category</strong></TableCell>
          <TableCell align="right"><strong>Qty</strong></TableCell>
          <TableCell><strong>Supplier</strong></TableCell>
          <TableCell align="right"><strong>Price (₹)</strong></TableCell>
          <TableCell><strong>Actions</strong></TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {products.length === 0 ? (
          <TableRow>
            <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
              No products found
            </TableCell>
          </TableRow>
        ) : (
          products.map((product) => (
            <TableRow key={product.id} hover>
              <TableCell>{product.name}</TableCell>
              <TableCell>{product.sku}</TableCell>
              <TableCell>{product.category}</TableCell>
              <TableCell align="right">{product.quantity}</TableCell>
              <TableCell>{product.supplier?.name || "N/A"}</TableCell>
              <TableCell align="right">₹{product.price}</TableCell>
              <TableCell>
                <Button
                  variant="text"
                  size="small"
                  onClick={() => handleEdit(product)}
                  sx={{ minWidth: 0, mr: 1 }}
                >
                  Edit
                </Button>
                <Button
                  variant="text"
                  color="error"
                  size="small"
                  onClick={() => handleDelete(product.id)}
                  sx={{ minWidth: 0 }}
                >
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  </TableContainer>
</Paper> */}

{/* Edit Modal */}
<Modal open={open} onClose={handleClose}>
  <Box sx={{
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: { xs: '90%', sm: 500 },
    bgcolor: 'background.paper',
    boxShadow: 24,
    p: 3,
    borderRadius: 2
  }}>
    <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
      Edit Product
    </Typography>
    
    <Box component="form" onSubmit={(e) => {
      e.preventDefault();
      handleApply();
    }}>
      <Grid container spacing={2}>
        <Grid size={{xs:12,sm:6}} >
          <TextField
            fullWidth
            size="small"
            margin="normal"
            label="Name"
            value={currentProduct?.name || ""}
            required
            onChange={(e) => handleChange("name", e.target.value)}
          />
        </Grid>
        <Grid size={{xs:12,sm:6}} >
          <TextField
            fullWidth
            size="small"
            margin="normal"
            label="SKU"
            value={currentProduct?.sku || ""}
            required
            onChange={(e) => handleChange("sku", e.target.value)}
          />
        </Grid>
        <Grid size={{xs:12,sm:6}}>
          <TextField
            fullWidth
            size="small"
            margin="normal"
            label="Category"
            value={currentProduct?.category || ""}
            required
            onChange={(e) => handleChange("category", e.target.value)}
          />
        </Grid>
        <Grid size={{xs:12,sm:6}} >
          <TextField
            fullWidth
            size="small"
            margin="normal"
            label="Quantity"
            type="number"
            value={currentProduct?.quantity || ""}
            required
            onChange={(e) => handleChange("quantity", e.target.value)}
          />
        </Grid>
        <Grid size={{xs:12,sm:6}} >
          <TextField
            fullWidth
            select
            size="small"
            margin="normal"
            label="Supplier"
            value={currentProduct?.supplier?.id || ""}
            required
            onChange={(e) => handleChange("supplier", { id: Number(e.target.value) })}
          >
            {suppliers.map((supplier) => (
              <MenuItem key={supplier.id} value={supplier.id}>
                {supplier.name}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
        <Grid size={{xs:12,sm:6}}>
          <TextField
            fullWidth
            size="small"
            margin="normal"
            label="Price (₹)"
            type="number"
            value={currentProduct?.price || ""}
            required
            onChange={(e) => handleChange("price", e.target.value)}
          />
        </Grid>
      </Grid>
      
      <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
        <Button onClick={handleClose} variant="outlined">
          Cancel
        </Button>
        <Button type="submit" variant="contained" color="primary">
          Save Changes
        </Button>
      </Box>
    </Box>
  </Box>
</Modal>





    </>
  );
};

export default ProductTable;
