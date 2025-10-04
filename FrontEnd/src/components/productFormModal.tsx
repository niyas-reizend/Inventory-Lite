import {
  Box,
  Modal,
  TextField,
  Button,
  MenuItem,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { addProduct } from "../services/allApi";
addProduct

type Supplier = {
  id: number;
  name: string;
};

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
};

const ProductFormModal = ({
  open,
  handleClose,
  refresh,
  suppliers
}: {
  open: boolean;
  handleClose: () => void;
  refresh: () => void;
  suppliers:Supplier[]
}) => {
  const [form, setForm] = useState({
    name: "",
    sku: "",
    price: "",
    quantity: "",
    category: "",
    supplierId: "",
  });

  // const [suppliers, setSuppliers] = useState<any[]>([]);

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {

    await addProduct(form);
    handleClose();
    refresh();
    setForm({ name: "", sku: "", price: "", quantity: "", category: "", supplierId: "" });
  };

  // useEffect(() => {
  //   (async () => {
  //     const res = await fetchAllSuppliers();
  //     console.log(res);
      
  //     setSuppliers(res.data.data);
  //   })();
  // }, []);

  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={style}>
        <form onSubmit={(e)=>{
          e.preventDefault();
          handleSubmit();
        }}>
        <Typography variant="h6" mb={2}>Add Product</Typography>
        <TextField
          fullWidth
          name="name"
          label="Product Name"
          value={form.name}
          onChange={handleChange}
          margin="normal"
          required
        />
        <TextField
          fullWidth
          name="sku"
          label="SKU"
          value={form.sku}
          onChange={handleChange}
          margin="normal"
          required
        />
        <TextField
          fullWidth
          name="price"
          label="Price"
          value={form.price}
          onChange={handleChange}
          type="number"
          margin="normal"
          required
        />
        <TextField
          fullWidth
          name="quantity"
          label="Quantity"
          value={form.quantity}
          onChange={handleChange}
          type="number"
          margin="normal"
          required
        />
        <TextField
          fullWidth
          name="category"
          label="Category"
          value={form.category}
          required
          onChange={handleChange}
          margin="normal"
        />
        <TextField
          select
          fullWidth
          name="supplierId"
          label="Supplier"
          value={form.supplierId}
          onChange={handleChange}
          margin="normal"
          required
        >
          {suppliers?.map((s) => (
            <MenuItem key={s.id} value={s.id}>{s.name}</MenuItem>
          ))}
        </TextField>
        
        <Button  type="submit" variant="contained" fullWidth sx={{ mt: 2 }} >
          Submit
        </Button>
        </form>
      </Box>
    </Modal>
  );
};
export default ProductFormModal;
