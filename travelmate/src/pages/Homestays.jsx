import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";

const STORAGE_KEY = "tm_homestays";

const defaultHomestays = [
  {
    id: 1,
    title: "Cozy Hillview Homestay",
    location: "Ooty",
    price: 2500,
    facilities: "WiFi • Breakfast • Mountain View",
  },
  {
    id: 2,
    title: "Beachside Retreat",
    location: "Goa",
    price: 3200,
    facilities: "AC • Pool • Beach Access",
  },
];

export default function Homestays() {
  const { user } = useAuth();
  const [homestays, setHomestays] = useState([]);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    title: "",
    location: "",
    price: "",
    facilities: "",
  });

  // load from localStorage once
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved) setHomestays(saved);
    else setHomestays(defaultHomestays);
  }, []);

  // sync to localStorage
  useEffect(() => {
    if (homestays.length) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(homestays));
    }
  }, [homestays]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.title || !form.location || !form.price) return;

    if (editing) {
      setHomestays((prev) =>
        prev.map((h) => (h.id === editing ? { ...h, ...form } : h))
      );
    } else {
      const newHomestay = {
        id: Date.now(),
        ...form,
        price: Number(form.price),
      };
      setHomestays((prev) => [...prev, newHomestay]);
    }
    setForm({ title: "", location: "", price: "", facilities: "" });
    setEditing(null);
  }

  function handleEdit(h) {
    setEditing(h.id);
    setForm({
      title: h.title,
      location: h.location,
      price: h.price,
      facilities: h.facilities,
    });
  }

  function handleDelete(id) {
    setHomestays((prev) => prev.filter((h) => h.id !== id));
  }

  function handleBook(h) {
    alert(`Booking requested for ${h.title} at ₹${h.price} / night`);
  }

  const filtered = homestays.filter(
    (h) =>
      h.title.toLowerCase().includes(search.toLowerCase()) ||
      h.location.toLowerCase().includes(search.toLowerCase())
  );

  const isHost = user.role === "host" || user.role === "admin";

  return (
    <section>
      <h2>Homestay Listings & Management</h2>
      <p>
        Search for homestays by location or name. Hosts can add and manage
        listings.
      </p>

      <input
        placeholder="Search by location or name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ margin: "1rem 0", width: "100%", maxWidth: 400 }}
      />

      {isHost && (
        <div
          style={{
            border: "1px solid #e5e7eb",
            padding: "1rem",
            marginBottom: "1rem",
          }}
        >
          <h3>{editing ? "Edit Homestay" : "Add Homestay"}</h3>
          <form onSubmit={handleSubmit}>
            <label>
              Title
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
              />
            </label>
            <label>
              Location
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
              />
            </label>
            <label>
              Price per night (₹)
              <input
                name="price"
                type="number"
                value={form.price}
                onChange={handleChange}
              />
            </label>
            <label>
              Facilities
              <input
                name="facilities"
                value={form.facilities}
                onChange={handleChange}
              />
            </label>
            <button type="submit" style={{ marginTop: "0.5rem" }}>
              {editing ? "Update" : "Add"}
            </button>
          </form>
        </div>
      )}

      <div
        style={{
          display: "grid",
          gap: "1rem",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        }}
      >
        {filtered.map((h) => (
          <article
            key={h.id}
            style={{ border: "1px solid #e5e7eb", padding: "1rem" }}
          >
            <h3>{h.title}</h3>
            <p>{h.location}</p>
            <p>₹{h.price} / night</p>
            <p style={{ fontSize: 14, color: "#4b5563" }}>{h.facilities}</p>
            <button onClick={() => handleBook(h)} style={{ marginTop: "0.5rem" }}>
              Book Now
            </button>
            {isHost && (
              <div style={{ marginTop: "0.5rem" }}>
                <button onClick={() => handleEdit(h)}>Edit</button>
                <button
                  onClick={() => handleDelete(h.id)}
                  style={{ marginLeft: "0.5rem" }}
                >
                  Delete
                </button>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
