import React, { useState } from 'react';

function BookingForm() {
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    diners: 1,
    name: '',
    phone: '',
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Reservation submitted for ${formData.name} on ${formData.date} at ${formData.time}`);
    // In real project, you'd send this data to an API
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '400px', margin: '0 auto' }}>
      <h2>Reserve a Table</h2>
      <label>Date:</label>
      <input type="date" name="date" onChange={handleChange} required />
      <label>Time:</label>
      <input type="time" name="time" onChange={handleChange} required />
      <label>Number of Diners:</label>
      <input type="number" name="diners" min="1" onChange={handleChange} required />
      <label>Name:</label>
      <input type="text" name="name" onChange={handleChange} required />
      <label>Phone Number:</label>
      <input type="tel" name="phone" onChange={handleChange} required />
      <button type="submit">Book Now</button>
    </form>
  );
}

export default BookingForm;
