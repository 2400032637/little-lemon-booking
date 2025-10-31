import React, { useState } from "react";
import BookingForm from "./BookingForm";
import "./App.css";

function App() {
  const [submittedData, setSubmittedData] = useState(null);

  const handleBookingSubmit = (formData) => {
    setSubmittedData(formData);
  };

  return (
    <div className="App">
      <header className="header">
        <h1>Little Lemon Restaurant</h1>
        <nav>
          <a href="#home">Home</a>
          <a href="#menu">Menu</a>
          <a href="#booking">Book a Table</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section id="booking" className="booking-section">
          <h2>Book a Table</h2>
          {!submittedData ? (
            <BookingForm onSubmit={handleBookingSubmit} />
          ) : (
            <div className="confirmation">
              <h3>Booking Confirmed!</h3>
              <p>
                Thank you, {submittedData.name}! Your table for{" "}
                {submittedData.guests} guests on {submittedData.date} at{" "}
                {submittedData.time} is confirmed.
              </p>
            </div>
          )}
        </section>
      </main>

      <footer>
        <p>© 2025 Little Lemon. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
