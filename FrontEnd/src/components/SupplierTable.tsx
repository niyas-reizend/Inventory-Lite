import { 
  Box, 
  Typography, 
  TableContainer, 
  Table, 
  TableHead, 
  TableRow, 
  TableCell, 
  TableBody, 
  Button, 
  Paper,
  useMediaQuery,
  useTheme,
  IconButton,
  Modal,
  TextField,
  Tooltip
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import { useState } from "react";
import { updateSupplier } from "../services/allApi";


interface Supplier {
  id: number;
  name: string;
  email: string;
  contact: string;
  address: string;
}

const SupplierTable = ({
  suppliers,
  refresh,
}: {
  suppliers: any[];
  refresh: () => void;
}) => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));

  const [open, setOpen] = useState(false);
  const [currentSupplier, setCurrentSupplier] = useState<Supplier | null>(null);

  const handleClose = () => {
  setOpen(false);
  setCurrentSupplier(null);
};

const handleChange = (field: keyof Supplier, value: string) => {
  setCurrentSupplier((prev) => ({
    ...prev!,
    [field]: value,
  }));
};

const handleApply = async () => {
  try {
    await updateSupplier(currentSupplier!.id,currentSupplier!); 
    setOpen(false);
    refresh();
  } catch (err) {
    console.error(err);
  }
};

  return (
    <>

  <Box sx={{ 
      mt: 4,
      p: 2,
      backgroundColor: 'background.paper',
      borderRadius: 2,
      boxShadow: 1
    }}>
      <Typography 
        variant="h5" 
        gutterBottom
        sx={{ 
          fontWeight: 600,
          color: 'primary.main',
          mb: 3
        }}
      >
        Suppliers List
      </Typography>

      <TableContainer 
        component={Paper}
        sx={{
          overflowX: 'auto',
          boxShadow: 'none',
          border: `1px solid ${theme.palette.divider}`
        }}
      >
        <Table size={isSmallScreen ? 'small' : 'medium'}>
          <TableHead sx={{ backgroundColor: theme.palette.grey[50] }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 700 }}>ID</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Name</TableCell>
              {!isSmallScreen && (
                <>
                  <TableCell sx={{ fontWeight: 700 }}>Email</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Contact</TableCell>
                </>
              )}
              <TableCell sx={{ fontWeight: 700 }}>Address</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {suppliers.map((supplier) => (
              <TableRow 
                key={supplier.id}
                hover
                sx={{ '&:last-child td': { borderBottom: 0 } }}
              >
                <TableCell>{supplier.id}</TableCell>
                <TableCell sx={{ fontWeight: 500 }}>{supplier.name}</TableCell>
                {!isSmallScreen && (
                  <>
                    <TableCell>{supplier.email}</TableCell>
                    <TableCell>{supplier.contact}</TableCell>
                  </>
                )}
                <TableCell sx={{ 
                  maxWidth: 200,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis'
                }}>
                  {supplier.address}
                </TableCell>
                <TableCell>
                  {isSmallScreen ? (
                    <Tooltip title="Edit">
                      <IconButton
                        color="primary"
                        onClick={() => {
                          setCurrentSupplier(supplier);
                          setOpen(true);
                        }}
                      >
                        <EditIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  ) : (
                    <Button
                      variant="outlined"
                      size="small"
                      startIcon={<EditIcon />}
                      onClick={() => {
                        setCurrentSupplier(supplier);
                        setOpen(true);
                      }}
                    >
                      Edit
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>




































    <Modal open={open} onClose={handleClose}>
  <Box
    sx={{
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      bgcolor: "background.paper",
      boxShadow: 24,
      p: 4,
      width: 400,
    }}
  >
    <Typography variant="h6" gutterBottom>
      Edit Supplier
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
        value={currentSupplier?.name || ""}
        onChange={(e) => handleChange("name", e.target.value)}
        required
      />
      <TextField
        fullWidth
        margin="normal"
        label="Email"
        value={currentSupplier?.email || ""}
        onChange={(e) => handleChange("email", e.target.value)}
        required
      />
      <TextField
        fullWidth
        margin="normal"
        label="Contact"
        value={currentSupplier?.contact || ""}
        onChange={(e) => handleChange("contact", e.target.value)}
        required
      />
      <TextField
        fullWidth
        margin="normal"
        label="Address"
        value={currentSupplier?.address || ""}
        onChange={(e) => handleChange("address", e.target.value)}
        required
      />
      <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
        Apply
      </Button>
    </form>
  </Box>
</Modal>

    

    </> 
  );
};

export default SupplierTable;
