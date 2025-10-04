import React, { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Grid,
  TextField,
  MenuItem,
  Button,
  Box,
  InputAdornment
} from "@mui/material";
// import dayjs from "dayjs";

interface Product {
  id: number;
  name: string;
}

interface Props {
  products: Product[];
  onAdd: (entry: {
    productId: number;
    quantityAdded: number;
    // date: string;
    note: string;
  }) => void;
}

const StockEntry: React.FC<Props> = ({ products, onAdd }) => {
  const [productId, setProductId] = useState<number | "">("");
  const [quantity, setQuantity] = useState<number | "">("");
//   const [date, setDate] = useState<string>(dayjs().format("YYYY-MM-DD"));
  const [note, setNote] = useState<string>("");

  const handleSubmit = () => {
    if (!productId || !quantity) return;
    onAdd({ productId: Number(productId), quantityAdded: Number(quantity),note });
    setProductId("");
    setQuantity("");
    setNote("");
  };

  return (
    // <Card sx={{ mb: 4 ,mt:4}}>
    //   <CardContent>
    //     <Typography variant="h6" gutterBottom>
    //       Stock Management
    //     </Typography>
    //     <Grid container spacing={2}alignItems="center" justifyContent={"space-between"}>
    //       <Grid size={{ xs: 12, sm: 2 }}>
    //         <TextField
    //           select
    //           fullWidth
    //           label="Product"
    //           value={productId}
    //           onChange={(e) => setProductId(Number(e.target.value))}
    //         >
    //           {products.map((p) => (
    //             <MenuItem key={p.id} value={p.id}>
    //               {p.name}
    //             </MenuItem>
    //           ))}
    //         </TextField>
    //       </Grid>

    //       <Grid size={{ xs: 12, sm: 2 }}>
    //         <TextField
    //           fullWidth
    //           type="number"
    //           label="Quantity"
    //           value={quantity}
    //           onChange={(e) => setQuantity(Number(e.target.value))}
    //         />
    //       </Grid>


    //       <Grid size={{ xs: 12, sm: 2 }}>
    //         <TextField
    //           fullWidth
    //           label="Note"
    //           value={note}
    //           onChange={(e) => setNote(e.target.value)}
    //         />
    //       </Grid>

    //       <Grid size={{ xs: 12, sm: 2 }}  textAlign="right">
    //         <Box >
    //             <Button
    //             variant="contained"
    //             color="primary"
    //             onClick={handleSubmit}
    //             fullWidth
    //             sx={{ minWidth: "100px" ,borderRadius: 4,}}
    //             >
    //             Add Stock
    //             </Button>

    //         </Box>
    //       </Grid>
    //     </Grid>
    //   </CardContent>
    // </Card>


    <Card sx={{ 
  mb: 4,
  mt: 4,
  borderRadius: 2,
  boxShadow: 3,
  transition: 'all 0.3s ',
  '&:hover': {
    border: `1px solid blue`,
    boxShadow: 2
  }
}}>
  <CardContent sx={{ p: 3 }}>
    <Typography variant="h6" gutterBottom sx={{ 
      fontWeight: 600,
      color: 'primary.main',
      mb: 3
    }}>
      Stock Management
    </Typography>
    
    <Grid container spacing={2} alignItems="flex-end">
      <Grid size={{xs:12,sm:4,md:3}} >
        <TextField
          select
          fullWidth
          label="Product"
          value={productId}
          onChange={(e) => setProductId(Number(e.target.value))}
          size="small"
          InputProps={{
            sx: { borderRadius: 2 }
          }}
        >
          {products.map((p) => (
            <MenuItem key={p.id} value={p.id}>
              {p.name}
            </MenuItem>
          ))}
        </TextField>
      </Grid>

      <Grid size={{xs:12,sm:4,md:3}} >
        <TextField
          fullWidth
          type="number"
          label="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          size="small"
          InputProps={{
            sx: { borderRadius: 2 },
            endAdornment: (
              <InputAdornment position="end">
                <Typography variant="caption" color="text.secondary">
                  units
                </Typography>
              </InputAdornment>
            )
          }}
        />
      </Grid>

      <Grid size={{xs:12,sm:4,md:3}} >
        <TextField
          fullWidth
          label="Note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          size="small"
          InputProps={{
            sx: { borderRadius: 2 }
          }}
        />
      </Grid>

      <Grid size={{xs:12,sm:12,md:3}}  sx={{ textAlign: { xs: 'center', sm: 'right' } }}>
        <Button
          variant="contained"
          color="primary"
          onClick={handleSubmit}
          sx={{ 
            minWidth: 120,
            borderRadius: 2,
            py: 1,
            px: 3,
            fontWeight: 500
          }}
        >
          Add Stock
        </Button>
      </Grid>
    </Grid>
  </CardContent>
</Card>









  );
};

export default StockEntry;
