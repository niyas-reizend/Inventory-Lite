import {
  Box,
  Modal,
  TextField,
  Button,
  MenuItem,
  Typography,
  Paper,
} from "@mui/material";
import { useState } from "react";
import { addStockHistory } from "../services/allApi"; // ← you should have this API function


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

const StockHistoryFormModal = ({
  open,
  handleClose,
  refresh,
  products,
}: {
  open: boolean;
  handleClose: () => void;
  refresh: () => void;
  products: any;
}) => {
  const [form, setForm] = useState({
    productId: "",
    changeType: "",
    quantity: "",
    // date: "",
    remarks: "",
  });
  
  
  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    await addStockHistory({
    changeType:form.changeType,
    productId:Number(form.productId),
    quantity:Number(form.quantity),
    remarks:form.remarks
  }); 
    handleClose();
    refresh();
    setForm({
      productId: "",
      quantity: "",
      changeType: "",
      // date: "",
      remarks: "",
    });
  };
  console.log(products);
  

  return (
    // <Modal open={open} onClose={handleClose}>
    //   <Box sx={style}>
    //     <form
    //       onSubmit={(e) => {
    //         e.preventDefault();
    //         handleSubmit();
    //       }}
    //     >
    //       <Typography variant="h6" mb={2}>
    //         Add Stock History
    //       </Typography>

    //       <TextField
    //         select
    //         fullWidth
    //         name="productId"
    //         label="Product"
    //         value={form.productId}
    //         onChange={handleChange}
    //         margin="normal"
    //         required
    //       >
    //         {products?.map((p:any) => (
    //           <MenuItem key={p.id} value={p.id}>
    //             {p.name}
    //           </MenuItem>
    //         ))}
    //       </TextField>

    //       <TextField
    //         fullWidth
    //         name="quantity"
    //         label="Quantity"
    //         type="number"
    //         value={form.quantity}
    //         onChange={handleChange}
    //         margin="normal"
    //         required
    //       />

    //       <TextField
    //         select
    //         fullWidth
    //         name="changeType"
    //         label="Change Type"
    //         value={form.changeType}
    //         onChange={handleChange}
    //         margin="normal"
    //         required
    //       >
    //         <MenuItem value="Sold">Sold</MenuItem>
    //         <MenuItem value="Damaged">Damaged</MenuItem>
    //         <MenuItem value="Returned">Returned</MenuItem>
    //       </TextField>

    //       <TextField
    //         fullWidth
    //         name="remarks"
    //         label="Remarks (optional)"
    //         value={form.remarks}
    //         onChange={handleChange}
    //         margin="normal"
    //       />

    //       <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
    //         Submit
    //       </Button>
    //     </form>
    //   </Box>
    // </Modal>





    <Modal 
  open={open} 
  onClose={handleClose}
  sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
>
  <Paper sx={{
    width: { xs: '90%', sm: 500 },
    p: 3,
    borderRadius: 2,
    boxShadow: 24
  }}>
    <Box 
      component="form"
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmit();
      }}
    >
      <Typography variant="h6" mb={3}>
        Add Stock History
      </Typography>

      <TextField
        select
        fullWidth
        name="productId"
        label="Product"
        value={form.productId}
        onChange={handleChange}
        margin="normal"
        size="small"
        required
      >
        {products?.map((p:any) => (
          <MenuItem key={p.id} value={p.id}>
            {p.name}
          </MenuItem>
        ))}
      </TextField>

      <TextField
        fullWidth
        name="quantity"
        label="Quantity"
        type="number"
        value={form.quantity}
        onChange={handleChange}
        margin="normal"
        size="small"
        required
      />

      <TextField
        select
        fullWidth
        name="changeType"
        label="Change Type"
        value={form.changeType}
        onChange={handleChange}
        margin="normal"
        size="small"
        required
      >
        <MenuItem value="Sold">Sold</MenuItem>
        <MenuItem value="Damaged">Damaged</MenuItem>
        <MenuItem value="Returned">Returned</MenuItem>
      </TextField>

      <TextField
        fullWidth
        name="remarks"
        label="Remarks (optional)"
        value={form.remarks}
        onChange={handleChange}
        margin="normal"
        size="small"
        multiline
        rows={3}
      />

      <Button 
        type="submit" 
        variant="contained" 
        fullWidth 
        sx={{ mt: 3, py: 1 }}
      >
        Submit
      </Button>
    </Box>
  </Paper>
</Modal>

  );
};

export default StockHistoryFormModal;
