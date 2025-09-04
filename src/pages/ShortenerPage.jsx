import URLForm from "../components/URLForm.jsx";
import URLList from "../components/URLList.jsx";

export default function ShortenerPage({ links, setLinks }) {
  const handleShorten = (urls) => {
    const newLinks = urls.map((url) => {
      const shortcode =
        url.shortcode || Math.random().toString(36).substring(2, 7);
      const expiry = url.validity
        ? new Date(Date.now() + url.validity * 60000).toLocaleString()
        : new Date(Date.now() + 30 * 60000).toLocaleString();

      return {
        longUrl: url.longUrl,
        shortcode,
        expiry,
      };
    });

    setLinks([...links, ...newLinks]);
    localStorage.setItem(
      "short_links",
      JSON.stringify([...links, ...newLinks])
    );
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>URL Shortener</h2>
      <URLForm onShorten={handleShorten} />
      <URLList links={links} />
    </div>
  );
}
