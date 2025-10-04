import { createTheme } from '@mui/material/styles';
declare module '@mui/material/styles' {
  interface Palette {
    chartColors: string[];
  }
  interface PaletteOptions {
    chartColors?: string[];
  }
}

const theme = createTheme({
  palette: {
    background: {
      default: '#90D1CA', // Set as default background
      paper: '#ffffff',   // Keep cards white
    },
    secondary: {
      light: '#129990',  // Your teal color
      main: '#096B68',   // A darker variant
      dark: '#063e3c',   // Even darker
    },
    chartColors: [
      '#0088FE', '#00C49F', '#FFBB28', '#FF8042', 
      '#A4DE6C', '#D0ED57', '#8884D8', '#82CA9D'
    ],
    // ... rest of your theme
  },
});
export default theme;