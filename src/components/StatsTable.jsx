import { Table, TableBody, TableCell, TableHead, TableRow, Paper } from "@mui/material";

export default function StatsTable({ stats }) {
  return (
    <Paper style={{ marginTop: "20px" }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Short URL</TableCell>
            <TableCell>Created</TableCell>
            <TableCell>Expiry</TableCell>
            <TableCell>Clicks</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {stats.map((s, i) => (
            <TableRow key={i}>
              <TableCell>{window.location.origin}/{s.shortcode}</TableCell>
              <TableCell>{s.created}</TableCell>
              <TableCell>{s.expiry}</TableCell>
              <TableCell>{s.clicks}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}
