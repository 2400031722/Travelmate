import { useEffect, useState } from "react";

export default function Attractions() {
  const [attractions, setAttractions] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | success | error

  useEffect(() => {
    async function load() {
      try {
        setStatus("loading");
        // dummy public API as sample "attractions"
        const res = await fetch("https://dummyjson.com/products?limit=6");
        const data = await res.json();
        setAttractions(data.products || []);
        setStatus("success");
      } catch (err) {
        setStatus("error");
      }
    }
    load();
  }, []);

  if (status === "loading") return <p>Loading attractions...</p>;
  if (status === "error") return <p>Failed to load attractions.</p>;

  return (
    <section>
      <h2>Tourist Attraction Guide</h2>
      <p>Sample attractions fetched from a public API (for demo).</p>

      <div
        style={{
          display: "grid",
          gap: "1rem",
          gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
        }}
      >
        {attractions.map((a) => (
          <article
            key={a.id}
            style={{ border: "1px solid #e5e7eb", padding: "1rem" }}
          >
            <h3>{a.title}</h3>
            <p style={{ fontSize: 14 }}>{a.description}</p>
            <p style={{ fontSize: 13, color: "#6b7280" }}>
              Approx. price: ₹{a.price * 20}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
