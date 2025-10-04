// src/components/InventoryValueCard.tsx
import { ArrowForward } from "@mui/icons-material";
import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  // useTheme,
  Grid,
} from "@mui/material";

import { useNavigate } from "react-router-dom";
useNavigate;
interface Props {
  value: number;
}

const InventoryValueCard = ({ value }: Props) => {
  const navigate = useNavigate();
  // const theme = useTheme();

  return (
    <Grid
      size={{ xs: 12 }}
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        backgroundColor: "white",
        p: 3,
        borderRadius: 4,
        boxShadow: 1,
      }}
    >
      <Card
        sx={{
          width: "100%",
          maxWidth: 400,
          bgcolor: "background.paper",
          boxShadow: 3,
          borderRadius: 4,
          height: "100%",
          flex: 1,
          marginTop: 5,
        }}
      >
        <CardContent sx={{ textAlign: "center" }}>
          <Typography variant="body1" color="textSecondary" sx={{ mb: 5 }}>
            <b> InventoryLite</b> is a lightweight yet powerful inventory
            management system designed to help small business owners,
            shopkeepers, and warehouse managers keep full control over their
            stock. With InventoryLite, you can easily track your products,
            manage suppliers, record stock entries (like new arrivals), and
            monitor stock history including sales, returns, and damages. This
            tool simplifies inventory tracking, reduces errors, and provides a
            clear overview of your inventory value — enabling smarter business
            decisions, faster operations, and better control of your resources.
          </Typography>

          <Typography
            variant="h6"
            gutterBottom
            sx={{ fontWeight: 600 }}
          ></Typography>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
            Total Inventory Value
          </Typography>
          <Typography variant="h4" color="primary" sx={{ fontWeight: 700 }}>
            ₹ {value.toLocaleString("en-IN")}
          </Typography>
        </CardContent>
      </Card>

      <Box sx={{ mt: 5, width: "100%", textAlign: "center" }}>
        <Button
          variant="outlined"
          color="primary"
          size="large"
          endIcon={<ArrowForward />}
          sx={{
            px: 6,
            py: 1.5,
            fontSize: "1rem",
            borderRadius: 4,
            borderWidth: 2,
            "&:hover": {
              borderWidth: 2,
              backgroundColor: "primary.main",
              color: "white",
            },
          }}
          onClick={() => navigate("/addSupplier")}
        >
          Add Supplier
        </Button>
      </Box>
    </Grid>
  );
};

export default InventoryValueCard;
