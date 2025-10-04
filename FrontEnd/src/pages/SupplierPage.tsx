import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Button,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import SupplierFormModal from "../components/SupplierFormModal";
import { addSupplier, fetchAllSuppliers } from "../services/allApi";
import SupplierTable from "../components/SupplierTable";

const SupplierPage = () => {
  const [suppliers, setSuppliers] = useState([]);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [open, setOpen] = useState(false);

  const getSuppliers = async () => {
    try {
      const { data } = await fetchAllSuppliers();
      setSuppliers(data);
    } catch (err) {
      console.error("Failed to fetch suppliers", err);
    }
  };

  const handleAddSupplier = async (formData: any) => {
    try {
      await addSupplier(formData);
      setOpen(false);
      await getSuppliers();
    } catch (err) {
      console.error("Failed to add supplier", err);
    }
  };

  useEffect(() => {
    getSuppliers();
  }, []);

  return (
    <Box
      sx={{
        p: { xs: 2, sm: 3, md: 4 },
        backgroundColor: "background.default",
        minHeight: "100vh",
      }}
    >
      {/* Header Section */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          mb: 4,
          gap: 2,
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            color: "white",
            fontSize: { xs: "1.5rem", sm: "2rem" },
          }}
        >
          Supplier Management
        </Typography>

        <Button
          variant="contained"
          color="secondary"
          startIcon={!isMobile && <AddIcon />}
          onClick={() => setOpen(true)}
          sx={{
            px: 4,
            py: 1.5,
            fontSize: "1rem",
            borderRadius: 4,
            width: { xs: "100%", sm: "auto" },
            whiteSpace: "nowrap",
          }}
        >
          {isMobile ? "Add Supplier" : "Add New Supplier"}
        </Button>
      </Box>

      {/* Supplier Table Card */}
      <Box
        sx={{
          backgroundColor: "background.paper",
          borderRadius: 2,
          boxShadow: 1,
          overflow: "hidden",
          mb: 4,
        }}
      >
        <SupplierTable suppliers={suppliers} refresh={getSuppliers} />
      </Box>

      {/* Supplier Modal */}
      <SupplierFormModal
        open={open}
        onClose={() => setOpen(false)}
        onSubmit={handleAddSupplier}
      />
    </Box>
  );
};

export default SupplierPage;
