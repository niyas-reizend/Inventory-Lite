// import { useEffect, useState } from "react";
// import { Box, Typography, Button, useMediaQuery, useTheme } from '@mui/material';
// import AddIcon from "@mui/icons-material/Add";
// import StockHistoryTable from "../components/StockHistoryTable";
// import { fetchAllProducts, fetchStockHistory } from "../services/allApi";
// import StockHistoryFormModal from "../components/StockHistoryFormModal";

// const StockHistoryPage = () => {
//   const [stockHistory, setStockHistory] = useState<any[]>([]);
//   const [products, setProducts] = useState<any[]>([]);

//   const theme = useTheme();
//   const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
//   const [open, setOpen] = useState(false);

//   const getHistory = async () => {
//    try{
//      const res = await fetchStockHistory();

//     setStockHistory(res.data.data);

//    }catch(err){
//     console.log(err)
//    }
//   };
//   const getProducts = async () => {
//   try{
//     const res: any = await fetchAllProducts();
//     setProducts(res.data.products)
//     console.log(res);

//   }catch(err){
//      console.log(err)
//   }

// };

// // const getProducts = async () => {
// //     const {data : {products}} = await fetchAllProducts();
// //     setProducts(products)
// //       };

//   useEffect(() => {
//     getHistory();
//     getProducts()
//   }, []);

//   return (
//     // <Box sx={{ p: 4 }}>

//     //   <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
//     //     <Typography variant="h5">Stock History</Typography>
//     //     <Button
//     //       variant="contained"
//     //       startIcon={<AddIcon />}
//     //       onClick={() => setOpen(true)}
//     //     >
//     //       Add Stock History
//     //     </Button>
//     //   </Box>

//     //   <StockHistoryTable entries={stockHistory} />
//     //   <StockHistoryFormModal open={open} handleClose={() => setOpen(false)} products={products} refresh={getHistory}/>
//     // </Box>

//        <Box sx={{
//       p: { xs: 2, sm: 3, md: 4 },
//       backgroundColor: 'background.default',
//       minHeight: '100vh'
//     }}>
//       {/* Header Section */}
//       <Box sx={{
//         display: 'flex',
//         flexDirection: { xs: 'column', sm: 'row' },
//         justifyContent: 'space-between',
//         alignItems: { xs: 'flex-start', sm: 'center' },
//         mb: 4,
//         gap: 2
//       }}>
//         <Typography
//           variant="h4"
//           sx={{
//             fontWeight: 600,
//             color: "white",
//             fontSize: { xs: '1.5rem', sm: '2rem' }
//           }}
//         >
//           Stock History
//         </Typography>

//         <Button
//           variant="contained"
//           color="secondary"
//           startIcon={!isMobile && <AddIcon />}
//           onClick={() => setOpen(true)}
//           sx={{
//             px: 4,
//             py: 1.5,
//             fontSize: '0.875rem',
//             width: { xs: '100%', sm: 'auto' },
//             whiteSpace: 'nowrap'
//           }}
//         >
//           {isMobile ? 'Add Entry' : 'Add Stock History'}
//         </Button>
//       </Box>

//       {/* Table Section */}
//       <Box sx={{
//         backgroundColor: 'background.paper',
//         borderRadius: 2,
//         boxShadow: 1,
//         overflow: 'hidden'
//       }}>
//         <StockHistoryTable
//           entries={stockHistory}
//         />
//       </Box>

//       {/* Modal */}
//       <StockHistoryFormModal
//         open={open}
//         handleClose={() => setOpen(false)}
//         products={products}
//         refresh={getHistory}
//       />
//     </Box>
//   );
// };

// export default StockHistoryPage;
import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Button,
  useMediaQuery,
  useTheme,
  Paper,
  LinearProgress,
  Chip,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import StockHistoryTable from "../components/StockHistoryTable";
import { fetchAllProducts, fetchStockHistory } from "../services/allApi";
import StockHistoryFormModal from "../components/StockHistoryFormModal";

const StockHistoryPage = () => {
  const [stockHistory, setStockHistory] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [latestDate, setLatestDate] = useState<Date | null>(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [open, setOpen] = useState(false);

  const getHistory = async () => {
    try {
      setLoading(true);
      const res = await fetchStockHistory();
      setStockHistory(res.data.data);

          if (history.length > 0) {
      // Find the latest date from history
      const latest = stockHistory.reduce((latestItem, currentItem) =>
        new Date(currentItem.date) > new Date(latestItem.date) ? currentItem : latestItem
      );
      setLatestDate(new Date(latest.date));
    }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const getProducts = async () => {
    try {
      const res: any = await fetchAllProducts();
      setProducts(res.data.products);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getHistory();
    getProducts();
  }, []);

  // Calculate summary stats
  const totalEntries = stockHistory.length;
  const latestEntry = stockHistory[0]?.date || "No entries yet";

  return (
    <Box
      sx={{
        p: { xs: 2, sm: 3, md: 4 },
        background: "linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%)",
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
        <Box>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 700,
              color: theme.palette.primary.dark,
              fontSize: { xs: "1.8rem", sm: "2.5rem" },
              mb: 1,
            }}
          >
            Stock History
          </Typography>
          <Box sx={{ display: "flex", gap: 2 }}>
            <Chip
              icon={<TrendingUpIcon />}
              label={`${totalEntries} entries`}
              color="primary"
              variant="outlined"
            />
            <Chip
              label={`Latest: ${new Date(latestEntry).toLocaleDateString()}`}
              variant="outlined"
            />
          </Box>
        </Box>

        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          onClick={() => setOpen(true)}
          sx={{
            px: 4,
            py: 1.5,
            fontSize: "0.875rem",
            width: { xs: "100%", sm: "auto" },
            whiteSpace: "nowrap",
            borderRadius: 50,
            boxShadow: theme.shadows[3],
            "&:hover": {
              boxShadow: theme.shadows[6],
              transform: "translateY(-2px)",
            },
            transition: "all 0.3s ease",
          }}
        >
          {isMobile ? "Add Entry" : "Add Stock History"}
        </Button>
      </Box>

      {/* Stats Cards */}
      {!loading && (
        <Box
          sx={{
            display: "flex",
            gap: 3,
            mb: 4,
            flexWrap: "wrap",
          }}
        >
          <Paper
            sx={{
              p: 3,
              flex: 1,
              minWidth: 200,
              borderRadius: 3,
              background: "linear-gradient(45deg, #ffffff 0%, #f8f9fa 100%)",
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            }}
          >
            <Typography variant="h6" color="text.secondary">
              Total Entries
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 700 }}>
              {totalEntries}
            </Typography>
          </Paper>

          <Paper
            sx={{
              p: 3,
              flex: 1,
              minWidth: 200,
              borderRadius: 3,
              background: "linear-gradient(45deg, #ffffff 0%, #f8f9fa 100%)",
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            }}
          >
            <Typography variant="h6" color="text.secondary">
              Last Updated
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              {latestDate ? latestDate.toLocaleTimeString() : "No data"}
            </Typography>
          </Paper>
        </Box>
      )}

      {/* Table Section */}
      <Paper
        sx={{
          borderRadius: 3,
          overflow: "hidden",
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          border: "none",
          position: "relative",
        }}
      >
        {loading && <LinearProgress sx={{ height: 2 }} />}

        <Box
          sx={{
            backgroundColor: "background.paper",
            p: { xs: 1, sm: 2 },
          }}
        >
          <StockHistoryTable entries={stockHistory} />
        </Box>
      </Paper>

      {/* Modal */}
      <StockHistoryFormModal
        open={open}
        handleClose={() => setOpen(false)}
        products={products}
        refresh={getHistory}
      />
    </Box>
  );
};

export default StockHistoryPage;
