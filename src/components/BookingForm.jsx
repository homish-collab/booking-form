import React, { useState, useEffect } from "react";

function BookingForm() {
  // Example: assume /me API gives user info
  const [user, setUser] = useState({ name: "Homish", email: "tripathihomish18@gmail.com" });

  // Form state
  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [aadhaar, setAadhaar] = useState("");
  const [days, setDays] = useState(1);
  const [people, setPeople] = useState(1);
  const [meals, setMeals] = useState(false);

  const [price, setPrice] = useState(0);

  // Dynamic pricing
  useEffect(() => {
    const base = days * people * 250;
    const mealCost = meals ? days * people * 180 : 0;
    setPrice(base + mealCost);
  }, [days, people, meals]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const bookingData = {
      user,
      fullName,
      address,
      phone,
      aadhaar,
      days,
      people,
      meals,
      totalPrice: price,
    };
    console.log("Booking Submitted:", bookingData);
    alert("Booking saved ✅");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br">
      <div className="card">
        <h2 className="title">Accommodation Booking</h2>

        <form onSubmit={handleSubmit}>
          {/* User details (readonly) */}
          <div className="form-group">
            <label>Email</label>
            <input type="text" value={user.email} readOnly />
          </div>
          <div className="form-group">
            <label>Username</label>
            <input type="text" value={user.name} readOnly />
          </div>

          {/* Extra inputs */}
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Address</label>
            <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Phone Number</label>
            <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Aadhaar</label>
            <input type="text" value={aadhaar} onChange={(e) => setAadhaar(e.target.value)} required />
          </div>

          {/* Booking options */}
          <div className="form-group">
            <label>Number of Days</label>
            <input type="number" min="1" value={days} onChange={(e) => setDays(Number(e.target.value))} />
          </div>
          <div className="form-group">
            <label>Number of People</label>
            <input type="number" min="1" value={people} onChange={(e) => setPeople(Number(e.target.value))} />
          </div>
          <div className="form-group checkbox">
            <label>
              <input type="checkbox" checked={meals} onChange={(e) => setMeals(e.target.checked)} /> Include Meals (+₹180/day/person)
            </label>
          </div>

          {/* Price */}
          <div className="form-group">
            <label>Total Price</label>
            <input type="text" value={`₹${price}`} readOnly />
          </div>

          <button type="submit" className="btn">Confirm Booking</button>
        </form>
      </div>
    </div>
  );
}

export default BookingForm;
