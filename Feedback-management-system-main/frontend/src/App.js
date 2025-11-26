import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

// IMPORTANT: No hostname, nginx will proxy /api to backend-service
const API_BASE = "";

function App() {
  const [reviews, setReviews] = useState([]);
  const [formData, setFormData] = useState({
    user_name: "",
    email: "",
    message: "",
    rating: 1
  });

  const loadReviews = async () => {
    try {
      const res = await axios.get(`${API_BASE}/api/reviews`);
      setReviews(res.data);
    } catch (error) {
      console.error("Error loading reviews:", error);
    }
  };

  useEffect(() => {
    loadReviews();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE}/api/reviews`, formData);
      alert("✅ Feedback submitted!");
      setFormData({ user_name: "", email: "", message: "", rating: 1 });
      loadReviews();
    } catch (error) {
      console.error(error);
      alert("❌ Error submitting feedback");
    }
  };

  return (
    <div className="container">
      <h1>Feedback System</h1>

      <form onSubmit={handleSubmit}>
        <input name="user_name" value={formData.user_name} onChange={handleChange} placeholder="Your Name" required />
        <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Email" required />
        <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Message" required />
        <input name="rating" type="number" min="1" max="5" value={formData.rating} onChange={handleChange} required />
        <button type="submit">Submit Feedback</button>
      </form>

      <h2>Customer Feedback</h2>
      {reviews.map((r) => (
        <div key={r.id}>
          <strong>{r.user_name}</strong> ({r.rating}/5)
          <p>{r.message}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
