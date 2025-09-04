import { useState } from "react";
import { TextField, Button, Grid } from "@mui/material";
import { Logger } from "../lib/logger";

export default function URLForm({ onShorten }) {
  const [urls, setUrls] = useState([{ longUrl: "", validity: "", shortcode: "" }]);

  const handleChange = (index, field, value) => {
    const newUrls = [...urls];
    newUrls[index][field] = value;
    setUrls(newUrls);
  };

  const addRow = () => {
    if (urls.length < 5) setUrls([...urls, { longUrl: "", validity: "", shortcode: "" }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      urls.forEach((url) => {
        if (!url.longUrl.startsWith("http")) {
          throw new Error("Invalid URL format");
        }
      });
      onShorten(urls);
      Logger.info("URLs shortened", urls);
    } catch (err) {
      Logger.error("Validation failed", err.message);
      alert(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {urls.map((url, i) => (
        <Grid container spacing={2} key={i} style={{ marginBottom: "10px" }}>
          <Grid item xs={5}>
            <TextField
              label="Long URL"
              value={url.longUrl}
              onChange={(e) => handleChange(i, "longUrl", e.target.value)}
              fullWidth
              required
            />
          </Grid>
          <Grid item xs={3}>
            <TextField
              label="Validity (minutes)"
              type="number"
              value={url.validity}
              onChange={(e) => handleChange(i, "validity", e.target.value)}
              fullWidth
            />
          </Grid>
          <Grid item xs={3}>
            <TextField
              label="Preferred Shortcode"
              value={url.shortcode}
              onChange={(e) => handleChange(i, "shortcode", e.target.value)}
              fullWidth
            />
          </Grid>
        </Grid>
      ))}
      <Button onClick={addRow} disabled={urls.length >= 5}>
        Add Another
      </Button>
      <Button type="submit" variant="contained" color="primary">
        Shorten
      </Button>
    </form>
  );
}
