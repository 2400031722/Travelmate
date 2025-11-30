import { useAuth } from "../context/AuthContext.jsx";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="page">
        <h2>Please login</h2>
        <p>You need to login to see your dashboard.</p>
      </div>
    );
  }

  if (user.role === "admin") return <AdminView user={user} />;
  if (user.role === "host") return <HostView user={user} />;
  if (user.role === "guide") return <GuideView user={user} />;
  return <TouristView user={user} />;
}

/* ---------------- ADMIN ---------------- */

function AdminView({ user }) {
  const stats = { users: 42, homestays: 18, reviews: 67 };

  const flaggedReviews = [
    { id: 1, user: "Akash", homestay: "Cozy Hillview", reason: "Rude host" },
    { id: 2, user: "Meera", homestay: "Beachside Retreat", reason: "Spam text" },
  ];

  const pendingHosts = [
    { id: 1, name: "Rahul Verma", city: "Manali" },
    { id: 2, name: "Priya Singh", city: "Munnar" },
  ];

  return (
    <div className="page">
      <div className="hero">
        <div className="hero-text">
          <span className="badge badge-admin">ADMIN PORTAL</span>
          <h1>Welcome back, {user.name}</h1>
          <p>
            Monitor platform activity, verify homestays and keep all users safe and
            happy.
          </p>
        </div>
      </div>

      <div className="stat-row">
        <div className="stat">
          <div className="stat-label">Total Users</div>
          <div className="stat-value">{stats.users}</div>
        </div>
        <div className="stat">
          <div className="stat-label">Homestays Listed</div>
          <div className="stat-value">{stats.homestays}</div>
        </div>
        <div className="stat">
          <div className="stat-label">Reviews Posted</div>
          <div className="stat-value">{stats.reviews}</div>
        </div>
      </div>

      <div className="role-grid" style={{ marginTop: "1.5rem" }}>
        <div className="role-card">
          <h3>Pending Host Approvals</h3>
          <p>Review hosts before they start accepting bookings.</p>
          <ul>
            {pendingHosts.map((h) => (
              <li key={h.id}>
                <strong>{h.name}</strong> – {h.city}
              </li>
            ))}
          </ul>
        </div>

        <div className="role-card">
          <h3>Flagged Reviews</h3>
          <p>Check content that may violate community guidelines.</p>
          <ul>
            {flaggedReviews.map((r) => (
              <li key={r.id}>
                <strong>{r.user}</strong> @ {r.homestay} – {r.reason}
              </li>
            ))}
          </ul>
        </div>

        <div className="role-card">
          <h3>Quick Actions</h3>
          <p>Navigate to important admin areas.</p>
          <div className="btn-row">
            <Link to="/homestays">
              <button>View all homestays</button>
            </Link>
            <Link to="/reviews">
              <button className="btn-outline">Moderate reviews</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- HOST ---------------- */

function HostView({ user }) {
  const myHomestays = [
    {
      id: 1,
      name: "Sunrise View Homestay",
      city: "Munnar",
      pricePerNight: 2200,
      occupancy: "2–4 guests",
    },
    {
      id: 2,
      name: "Tea Estate Cottage",
      city: "Ooty",
      pricePerNight: 2800,
      occupancy: "2–3 guests",
    },
  ];

  const upcomingBookings = [
    {
      id: 1,
      guest: "Divya",
      homestay: "Sunrise View Homestay",
      dates: "12–14 Jan",
    },
    {
      id: 2,
      guest: "Rohit",
      homestay: "Tea Estate Cottage",
      dates: "20–22 Jan",
    },
  ];

  return (
    <div className="page">
      <div className="hero">
        <div className="hero-text">
          <span className="badge badge-host">HOMESTAY HOST PORTAL</span>
          <h1>Hi {user.name}, manage your stays</h1>
          <p>
            Add new homestays, update pricing and respond to upcoming guest
            bookings.
          </p>
          <div className="btn-row">
            <Link to="/homestays">
              <button>Go to Homestays page</button>
            </Link>
          </div>
        </div>
      </div>

      <div className="role-grid">
        <div className="role-card">
          <h3>Your Homestays</h3>
          <p>Overview of the properties you are hosting.</p>
          <ul>
            {myHomestays.map((h) => (
              <li key={h.id}>
                <strong>{h.name}</strong> – {h.city} – ₹{h.pricePerNight} / night (
                {h.occupancy})
              </li>
            ))}
          </ul>
          <div className="btn-row">
            <button className="btn-outline">+ Add new homestay (UI only)</button>
          </div>
        </div>

        <div className="role-card">
          <h3>Upcoming Bookings</h3>
          <p>Guests who will be checking in soon.</p>
          <ul>
            {upcomingBookings.map((b) => (
              <li key={b.id}>
                <strong>{b.guest}</strong> – {b.homestay} ({b.dates})
              </li>
            ))}
          </ul>
        </div>

        <div className="role-card">
          <h3>Host Tips</h3>
          <p>Improve your guest ratings:</p>
          <ul>
            <li>• Keep check-in instructions clear.</li>
            <li>• Respond quickly to guest messages.</li>
            <li>• Add local food & activity suggestions.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ---------------- TOURIST ---------------- */

function TouristView({ user }) {
  const recommendedHomestays = [
    {
      id: 1,
      name: "Cozy Hillview Homestay",
      city: "Ooty",
      pricePerNight: 2500,
      tag: "Mountain view",
    },
    {
      id: 2,
      name: "Beachside Retreat",
      city: "Goa",
      pricePerNight: 3200,
      tag: "Near beach",
    },
    {
      id: 3,
      name: "Backwater Cottage",
      city: "Alleppey",
      pricePerNight: 2800,
      tag: "Quiet & scenic",
    },
  ];

  const nearbyAttractions = [
    {
      id: 1,
      name: "Tea Garden Viewpoint",
      city: "Ooty",
      type: "Viewpoint",
    },
    { id: 2, name: "Baga Beach", city: "Goa", type: "Beach" },
    {
      id: 3,
      name: "Local Spice Market",
      city: "Alleppey",
      type: "Market",
    },
  ];

  return (
    <div className="page">
      <div className="hero">
        <div className="hero-text">
          <span className="badge badge-tourist">TOURIST PORTAL</span>
          <h1>Welcome, {user.name}</h1>
          <p>
            Discover homestays, explore attractions and plan a trip that feels like
            living with locals instead of staying in a hotel.
          </p>
          <div className="btn-row">
            <Link to="/homestays">
              <button>Browse all homestays</button>
            </Link>
            <Link to="/attractions">
              <button className="btn-outline">Open attraction guide</button>
            </Link>
            <Link to="/reviews">
              <button className="btn-outline">Write a review</button>
            </Link>
          </div>
        </div>
      </div>

      <h3>Recommended homestays for you</h3>
      <div className="role-grid" style={{ marginTop: "0.8rem" }}>
        {recommendedHomestays.map((h) => (
          <article key={h.id} className="role-card">
            <h3>{h.name}</h3>
            <p>
              {h.city} • ₹{h.pricePerNight} / night
            </p>
            <p style={{ fontSize: "0.85rem", marginTop: "0.3rem" }}>{h.tag}</p>
            <div className="btn-row">
              <button>View details (UI)</button>
              <button className="btn-outline">Book now (UI)</button>
            </div>
          </article>
        ))}
      </div>

      <h3 style={{ marginTop: "1.8rem" }}>Popular nearby attractions</h3>
      <div className="role-grid" style={{ marginTop: "0.8rem" }}>
        {nearbyAttractions.map((a) => (
          <article key={a.id} className="role-card">
            <h3>{a.name}</h3>
            <p>
              {a.city} • {a.type}
            </p>
            <p style={{ fontSize: "0.85rem", marginTop: "0.3rem" }}>
              Local guides can help you explore this spot better.
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}

/* ---------------- GUIDE ---------------- */

function GuideView({ user }) {
  const myTours = [
    {
      id: 1,
      name: "Hidden Waterfalls Trek",
      city: "Coorg",
      duration: "Half day",
      level: "Easy–Moderate",
    },
    {
      id: 2,
      name: "Old Town Heritage Walk",
      city: "Pondicherry",
      duration: "2 hours",
      level: "Easy",
    },
  ];

  const tips = [
    "Best time to visit hill stations is early morning.",
    "Ask tourists about their fitness level before treks.",
    "Keep a list of emergency numbers handy.",
  ];

  return (
    <div className="page">
      <div className="hero">
        <div className="hero-text">
          <span className="badge badge-guide">LOCAL GUIDE PORTAL</span>
          <h1>Namaste, {user.name}</h1>
          <p>
            Create experiences, not just trips. Share local stories, hidden gems and
            safe routes with travellers.
          </p>
          <div className="btn-row">
            <Link to="/attractions">
              <button>See attraction list</button>
            </Link>
          </div>
        </div>
      </div>

      <div className="role-grid">
        <div className="role-card">
          <h3>Your Tours</h3>
          <p>Experiences that you currently offer to travellers.</p>
          <ul>
            {myTours.map((t) => (
              <li key={t.id}>
                <strong>{t.name}</strong> – {t.city} ({t.duration}, {t.level})
              </li>
            ))}
          </ul>
          <div className="btn-row">
            <button className="btn-outline">+ Add new tour (UI)</button>
          </div>
        </div>

        <div className="role-card">
          <h3>Local Tips</h3>
          <p>Things you can share with tourists in chat / description.</p>
          <ul>
            {tips.map((tip, i) => (
              <li key={i}>• {tip}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
