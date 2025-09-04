export default function URLList({ links }) {
  return (
    <div>
      {links.map((link, i) => (
        <div key={i} style={{ marginBottom: "10px" }}>
          <p>Original: {link.longUrl}</p>
          <p>
            Shortened:{" "}
            <a
              href="#"
              onClick={() => window.open(link.longUrl, "_blank")}
            >
              {`http://localhost:5173/${link.shortcode}`}
            </a>
          </p>
          <p>Expires: {link.expiry}</p>
        </div>
      ))}
    </div>
  );
}
