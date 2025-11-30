import { useEffect, useState } from "react";

export default function AdminDashboard() {
  const [userCount, setUserCount] = useState(0);
  const [homestayCount, setHomestayCount] = useState(0);
  const [reviewCount, setReviewCount] = useState(0);

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("tm_users") || "[]");
    const homes = JSON.parse(localStorage.getItem("tm_homestays") || "[]");
    const reviews = JSON.parse(localStorage.getItem("tm_reviews") || "[]");
    setUserCount(users.length);
    setHomestayCount(homes.length);
    setReviewCount(reviews.length);
  }, []);

  return (
    <section>
      <h2>Admin Dashboard</h2>
      <p>Quick statistics about the platform.</p>
      <ul>
        <li>Total users registered: {userCount}</li>
        <li>Total homestays listed: {homestayCount}</li>
        <li>Total reviews: {reviewCount}</li>
      </ul>
      <p style={{ marginTop: "1rem", fontSize: 14 }}>
        (For this hackathon version, admin features focus on monitoring counts.
        In future work we can add user verification, dispute resolution, etc.)
      </p>
    </section>
  );
}
