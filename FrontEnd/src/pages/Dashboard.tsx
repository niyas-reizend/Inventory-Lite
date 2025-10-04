import { useEffect, useState } from "react";
import { fetchAllProducts, fetchRecentHistory } from "../services/allApi";
import InventoryValueCard from "../components/Inventory Value Card";
import RecentStockActions from "../components/RecentStockActions";
import DashProductTable from "../components/DashProductTable";
import { Box, Grid } from "@mui/material";

const Dashboard = () => {
  // const theme = useTheme();
  const [topProducts, setTopProducts] = useState<any[]>([]);
  // const [lowStockProducts, setLowStockProducts] = useState<any[]>([]);
  const [recentHistory, setRecentHistory] = useState<any[]>([]);
  const [inventoryValue, setInventoryValue] = useState<number>(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetchAllProducts();
        const products = res.data.products;
        console.log(products);

        // Top 5 by quantity
        setTopProducts(
          [...products].sort((a, b) => b.quantity - a.quantity).slice(0, 5)
        );

        // recent 5 stock history
        const stockres = await fetchRecentHistory();
        const history = stockres.data.data;
        console.log(history);
        setRecentHistory(
          [...history]
            .sort(
              (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
            )
            .slice(0, 5)
        );

        // Low stock
        // setLowStockProducts(  products.filter((p:any) => p.quantity <= 4));

        // Inventory value
        setInventoryValue(
          products.reduce(
            (acc: number, item: any) => acc + item.quantity * item.price,
            0
          )
        );
      } catch (err) {
        console.error("Error loading dashboard", err);
      }
    };

    fetchData();
  }, []);

  return (
    <>
      <Box
        sx={{
          p: { xs: 2, sm: 3 },
          backgroundColor: "background.default",
          minHeight: "100vh",
        }}
      >
        <Grid container spacing={3}>
          {/* Inventory Value Card - will take full width on mobile, half on larger screens */}

          <Grid size={{ xs: 12, md: 6, lg: 4 }}>
            <InventoryValueCard value={inventoryValue} />
          </Grid>

          {/* Recent Actions - will take full width */}
          <Grid size={{ xs: 12, lg: 8 }}>
            <RecentStockActions history={recentHistory} />
          </Grid>
        </Grid>
        {/* size={{ xs:12 ,lg:8}} */}
        {/* Products Table - will take full width */}
        <Grid size={{ xs: 12 }} marginTop={3}>
          <DashProductTable topProducts={topProducts} />
        </Grid>
      </Box>
    </>
  );
};

export default Dashboard;
