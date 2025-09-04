import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useParams } from "react-router-dom";
import ShortenerPage from "./pages/ShortenerPage";

function RedirectPage({ links }) {
  const { shortcode } = useParams();
  const link = links.find((l) => l.shortcode === shortcode);

  if (!link) return <p>Shortcode not found</p>;

  // Redirect to original URL
  window.location.href = link.longUrl;
  return null;
}

export default function App() {
  const [links, setLinks] = useState([]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<ShortenerPage links={links} setLinks={setLinks} />} />
        <Route path="/:shortcode" element={<RedirectPage links={links} />} />
      </Routes>
    </Router>
  );
}
