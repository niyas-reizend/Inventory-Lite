import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
} from "@mui/material";

const StockHistoryTable = ({ entries }: { entries: any}) => {
  return (
    <TableContainer component={Paper}>
      <Typography variant="h6" sx={{ m: 2 }}>
        Stock History Records
      </Typography>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell><strong>Product</strong></TableCell>
            <TableCell><strong>SKU</strong></TableCell>
            <TableCell><strong>Change Type</strong></TableCell>
            <TableCell><strong>Quantity</strong></TableCell>
            <TableCell><strong>Date</strong></TableCell>
            <TableCell><strong>Remarks</strong></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {entries.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} align="center">
                No stock history found.
              </TableCell>
            </TableRow>
          ) : (
            entries.map((entry:any) => (
              <TableRow key={entry.id}>
                <TableCell>{entry.product?.name || "N/A"}</TableCell>
                <TableCell>{entry.product?.sku || "N/A"}</TableCell>
                <TableCell>{entry.changeType}</TableCell>
                <TableCell>{entry.quantity}</TableCell>
                <TableCell>
                  {new Date(entry.date).toLocaleString("en-IN")}
                </TableCell>
                <TableCell>{entry.remarks || "-"}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default StockHistoryTable;
