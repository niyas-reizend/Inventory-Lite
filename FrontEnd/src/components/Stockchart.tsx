// import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
// import { Card, CardContent, Typography, useTheme ,Box,Chip} from "@mui/material";
// import { useEffect, useState } from "react";
// import { fetchAllProducts } from "../services/allApi";
// import { Assessment } from "@mui/icons-material";

// const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff8042", "#8dd1e1", "#d0ed57"];

// interface Product {
//   id: number;
//   name: string;
//   quantity: number;
// }

// const StockChart = () => {
//   const [products, setProducts] = useState<Product[]>([]);
//   const theme = useTheme();

//   useEffect(() => {
//     fetchProductData();
//   }, []);

//   const fetchProductData = async () => {
//     try {
//       const response = await fetchAllProducts();
//       const data = response.data.products || response;
//       console.log(data);
//        // adjust to your API
//       setProducts(data);
//     } catch (err) {
//       console.error("Error fetching product data", err);
//     }
//   };

//   const chartData = products.map((p) => ({
//     name: p.name,
//     value: p.quantity,
//   }));

//   console.log(chartData);
  

//   return (
//     <Card>
//       <CardContent>
//         <Typography variant="h6" gutterBottom>
//           Product Stock Distribution
//         </Typography>
//         {products.length === 0 ? (
//           <Typography>No products available</Typography>
//         ) : (
//           <ResponsiveContainer width="100%" height={300}>
//             <PieChart>
//               <Pie
//                 data={chartData}
//                 dataKey="value"
//                 nameKey="name"
//                 cx="50%"
//                 cy="50%"
//                 outerRadius={100}
//                 label
//               >
//                 {chartData.map((_, index) => (
//                   <Cell key={index} fill={COLORS[index % COLORS.length]} />
//                 ))}
//               </Pie>
//               <Tooltip />
//               <Legend />
//             </PieChart>
//           </ResponsiveContainer>
//         )}
//       </CardContent>
//     </Card>





// //   <Card sx={{ 
// //   borderRadius: 4,
// //   boxShadow: 2,
// //   border: `1px solid ${theme.palette.divider}`,
// //   height: '100%'
// // }}>
// //   <CardContent sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
// //     <Box sx={{ 
// //       display: 'flex',
// //       justifyContent: 'space-between',
// //       alignItems: 'center',
// //       mb: 2
// //     }}>
// //       <Typography variant="h5" sx={{ 
// //         fontWeight: 600,
// //         color: 'primary.main',
// //         display: 'flex',
// //         alignItems: 'center',
// //         gap: 1
// //       }}>
// //         <Assessment fontSize="medium" />
// //         Product Stock Distribution
// //       </Typography>
      
// //       <Chip 
// //         label={`${products.length} products`} 
// //         color="primary" 
// //         variant="outlined"
// //         size="small"
// //       />
// //     </Box>

// //     {products.length === 0 ? (
// //       <Box sx={{ 
// //         flex: 1,
// //         display: 'flex',
// //         alignItems: 'center',
// //         justifyContent: 'center',
// //         textAlign: 'center',
// //         p: 4
// //       }}>
// //         <Typography variant="body1" color="text.secondary">
// //           No products available for reporting
// //         </Typography>
// //       </Box>
// //     ) : (
// //       <Box sx={{ flex: 1, minHeight: 300 }}>
// //         <ResponsiveContainer width="100%" height="100%">
// //           <PieChart>
// //             <Pie
// //               data={chartData}
// //               dataKey="value"
// //               nameKey="name"
// //               cx="50%"
// //               cy="50%"
// //               innerRadius={60}
// //               outerRadius={90}
// //               paddingAngle={2}
// //               label={({ name, percent }) => `${name}: ${percent ? (percent * 100).toFixed(0) : 0}%`}
// //               labelLine={false}
// //             >
// //               {chartData.map((_, index) => (
// //                 <Cell 
// //                   key={index} 
// //                   fill={theme.palette.chartColors[index % theme.palette.chartColors.length]} 
// //                 />
// //               ))}
// //             </Pie>
// //             <Tooltip 
// //               formatter={(value, name) => [
// //                 `${value} units`,
// //                 name
// //               ]}
// //             />
// //             <Legend 
// //               layout="horizontal"
// //               verticalAlign="bottom"
// //               wrapperStyle={{ paddingTop: 20 }}
// //             />
// //           </PieChart>
// //         </ResponsiveContainer>
// //       </Box>
// //     )}
// //   </CardContent>
// // </Card>  



//   );
// };

// export default StockChart;




import { 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";
import { 
  Card, 
  CardContent, 
  Typography, 
  Box,
  Chip,
  Grid,
  Switch,
  FormControlLabel,
  Alert,
  LinearProgress,
  Divider,
  IconButton,
  Fade,
  Skeleton
} from "@mui/material";
import { useEffect, useState } from "react";
import { fetchAllProducts } from "../services/allApi";
import { Assessment,Inventory,TrendingUp,TrendingDown,Warning,CheckCircle,Error,Refresh,ViewModule,BarChart as BarChartIcon} from "@mui/icons-material";

const COLORS = [
  "#6366f1", // Indigo
  "#10b981", // Emerald
  "#f59e0b", // Amber
  "#ef4444", // Red
  "#8b5cf6", // Violet
  "#06b6d4", // Cyan
  "#84cc16", // Lime
  "#f97316", // Orange
  "#ec4899", // Pink
  "#14b8a6"  // Teal
];

interface Product {
  id: number;
  name: string;
  quantity: number;
}

interface ChartDataPoint {
  name: string;
  value: number;
  color: string;
  status: 'low' | 'medium' | 'high';
}

const StockChart = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'pie' | 'bar'>('pie');
  // const theme = useTheme();

  useEffect(() => {
    fetchProductData();
  }, []);

  const fetchProductData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetchAllProducts();
      const data = response.data.products || response;
      setProducts(data);
    } catch (err) {
      console.error("Error fetching product data", err);
      setError("Failed to load product data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getStockStatus = (quantity: number): 'low' | 'medium' | 'high' => {
    if (quantity < 10) return 'low';
    if (quantity < 50) return 'medium';
    return 'high';
  };

  const getStatusColor = (status: 'low' | 'medium' | 'high'): string => {
    switch (status) {
      case 'low': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'high': return '#10b981';
    }
  };

  const getStatusIcon = (status: 'low' | 'medium' | 'high') => {
    switch (status) {
      case 'low': return <Error sx={{ color: '#ef4444', fontSize: 16 }} />;
      case 'medium': return <Warning sx={{ color: '#f59e0b', fontSize: 16 }} />;
      case 'high': return <CheckCircle sx={{ color: '#10b981', fontSize: 16 }} />;
    }
  };

  const chartData: ChartDataPoint[] = products.map((p, index) => {
    const status = getStockStatus(p.quantity);
    return {
      name: p.name,
      value: p.quantity,
      color: COLORS[index % COLORS.length],
      status
    };
  });

  const totalStock = products.reduce((sum, p) => sum + p.quantity, 0);
  const lowStockItems = products.filter(p => getStockStatus(p.quantity) === 'low').length;
  const highestStock = Math.max(...products.map(p => p.quantity), 0);
  const averageStock = products.length > 0 ? Math.round(totalStock / products.length) : 0;

  const CustomTooltip = ({ active, payload}: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <Box
          sx={{
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(0, 0, 0, 0.1)',
            borderRadius: 2,
            padding: 2,
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
          }}
        >
          <Typography variant="subtitle2" fontWeight="bold">
            {data.name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Stock: {data.value} units
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
            {getStatusIcon(data.status)}
            <Typography variant="caption" sx={{ ml: 0.5, textTransform: 'capitalize' }}>
              {data.status} Stock
            </Typography>
          </Box>
        </Box>
      );
    }
    return null;
  };

  const CustomLegend = (props: any) => {
    const { payload } = props;
    return (
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'center', mt: 2 }}>
        {payload.map((entry: any, index: number) => (
          <Chip
            key={index}
            label={`${entry.value}: ${entry.payload.value}`}
            size="small"
            sx={{
              backgroundColor: entry.color,
              color: 'white',
              fontWeight: 'bold',
              '& .MuiChip-label': {
                px: 1
              }
            }}
          />
        ))}
      </Box>
    );
  };

  if (loading) {
    return (
      <Card sx={{ 
        background: 'linear-gradient(135deg,rgb(140, 152, 207) 0%, #764ba2 100%)',
        color: 'white'
      }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <Inventory sx={{ mr: 1 }} />
            <Typography variant="h6">Loading Inventory Data...</Typography>
          </Box>
          <Skeleton variant="rectangular" height={300} sx={{ borderRadius: 2, bgcolor: 'rgba(255,255,255,0.1)' }} />
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <CardContent>
          <Alert 
            severity="error" 
            action={
              <IconButton color="inherit" size="small" onClick={fetchProductData}>
                <Refresh />
              </IconButton>
            }
          >
            {error}
          </Alert>
        </CardContent>
      </Card>
    );
  }

  return (
    <Fade in={!loading}>
      <Card sx={{ 
        background: 'linear-gradient(135deg,rgb(30, 216, 179) 0%,rgb(103, 189, 220) 100%)',
        color: 'white',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
        borderRadius: 3
      }}>
        <CardContent>
          {/* Header */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Inventory sx={{ mr: 1, fontSize: 28 }} />
              <Typography variant="h5" fontWeight="bold">
                Inventory Stock Distribution
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <FormControlLabel
                control={
                  <Switch
                    checked={viewMode === 'bar'}
                    onChange={(e) => setViewMode(e.target.checked ? 'bar' : 'pie')}
                    sx={{
                      '& .MuiSwitch-switchBase.Mui-checked': {
                        color: 'white',
                      },
                      '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                        backgroundColor: 'rgba(255, 255, 255, 0.5)',
                      },
                    }}
                  />
                }
                label={
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    {viewMode === 'pie' ? <ViewModule /> : <BarChartIcon />}
                    <Typography variant="body2" sx={{ ml: 0.5 }}>
                      {viewMode === 'pie' ? 'Pie' : 'Bar'}
                    </Typography>
                  </Box>
                }
                sx={{ color: 'white' }}
              />
              <IconButton onClick={fetchProductData} sx={{ color: 'white' }}>
                <Refresh />
              </IconButton>
            </Box>
          </Box>

          {/* Stats Cards */}
          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid size ={{xs:12,sm:6,md:3}}>
              <Card sx={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(10px)' }}>
                <CardContent sx={{ textAlign: 'center', py: 2 }}>
                  <Assessment sx={{ fontSize: 32, color: '#10b981', mb: 1 }} />
                  <Typography variant="h6" color="white" fontWeight="bold">
                    {totalStock}
                  </Typography>
                  <Typography variant="body2" color="rgba(255, 255, 255, 0.8)">
                    Total Stock
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid size ={{xs:12,sm:6,md:3}}>
              <Card sx={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(10px)' }}>
                <CardContent sx={{ textAlign: 'center', py: 2 }}>
                  <TrendingUp sx={{ fontSize: 32, color: '#6366f1', mb: 1 }} />
                  <Typography variant="h6" color="white" fontWeight="bold">
                    {highestStock}
                  </Typography>
                  <Typography variant="body2" color="rgba(255, 255, 255, 0.8)">
                    Highest Stock
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid size ={{xs:12,sm:6,md:3}}>
              <Card sx={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(10px)' }}>
                <CardContent sx={{ textAlign: 'center', py: 2 }}>
                  <TrendingDown sx={{ fontSize: 32, color: '#f59e0b', mb: 1 }} />
                  <Typography variant="h6" color="white" fontWeight="bold">
                    {averageStock}
                  </Typography>
                  <Typography variant="body2" color="rgba(255, 255, 255, 0.8)">
                    Average Stock
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid size ={{xs:12,sm:6,md:3}}>
              <Card sx={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(10px)' }}>
                <CardContent sx={{ textAlign: 'center', py: 2 }}>
                  <Warning sx={{ fontSize: 32, color: '#ef4444', mb: 1 }} />
                  <Typography variant="h6" color="white" fontWeight="bold">
                    {lowStockItems}
                  </Typography>
                  <Typography variant="body2" color="rgba(255, 255, 255, 0.8)">
                    Low Stock Items
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          <Divider sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', mb: 3 }} />

          {/* Chart */}
          {products.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <Inventory sx={{ fontSize: 64, color: 'rgba(255, 255, 255, 0.5)', mb: 2 }} />
              <Typography variant="h6" color="rgba(255, 255, 255, 0.8)">
                No products available
              </Typography>
              <Typography variant="body2" color="rgba(255, 255, 255, 0.6)">
                Add some products to see the inventory distribution
              </Typography>
            </Box>
          ) : (
            <Box sx={{ 
              backgroundColor: 'rgba(255, 255, 255, 0.05)', 
              borderRadius: 2, 
              p: 2,
              backdropFilter: 'blur(10px)'
            }}>
              <ResponsiveContainer width="100%" height={400}>
                {viewMode === 'pie' ? (
                  <PieChart>
                    <Pie
                      data={chartData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={120}
                      innerRadius={60}
                      paddingAngle={2}
                      animationBegin={0}
                      animationDuration={800}
                    >
                      {chartData.map((entry, index) => (
                        <Cell 
                          key={index} 
                          fill={entry.color}
                          stroke="rgba(255, 255, 255, 0.2)"
                          strokeWidth={2}
                        />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                    <Legend content={<CustomLegend />} />
                  </PieChart>
                ) : (
                  <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.2)" />
                    <XAxis 
                      dataKey="name" 
                      tick={{ fill: 'white', fontSize: 12 }}
                      angle={-45}
                      textAnchor="end"
                      height={80}
                    />
                    <YAxis tick={{ fill: 'white', fontSize: 12 }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar 
                      dataKey="value" 
                      fill="#6366f1"
                      radius={[4, 4, 0, 0]}
                      animationDuration={800}
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={index} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                )}
              </ResponsiveContainer>
            </Box>
          )}

          {/* Stock Status Summary */}
          {products.length > 0 && (
            <Box sx={{ mt: 3 }}>
              <Typography variant="subtitle1" fontWeight="bold" mb={2}>
                Stock Status Overview
              </Typography>
              <Grid container spacing={1}>
                {chartData.map((item, index) => (
                  <Grid size={{xs:12,sm:6,md:4}} key={index}>
                    <Box sx={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                      borderRadius: 1,
                      p: 1,
                      backdropFilter: 'blur(10px)'
                    }}>
                      {getStatusIcon(item.status)}
                      <Box sx={{ ml: 1, flex: 1 }}>
                        <Typography variant="body2" fontWeight="bold" noWrap>
                          {item.name}
                        </Typography>
                        <Typography variant="caption" color="rgba(255, 255, 255, 0.8)">
                          {item.value} units
                        </Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={Math.min((item.value / highestStock) * 100, 100)}
                        sx={{
                          width: 60,
                          height: 4,
                          borderRadius: 2,
                          backgroundColor: 'rgba(255, 255, 255, 0.2)',
                          '& .MuiLinearProgress-bar': {
                            backgroundColor: getStatusColor(item.status)
                          }
                        }}
                      />
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}
        </CardContent>
      </Card>
    </Fade>
  );
};

export default StockChart;