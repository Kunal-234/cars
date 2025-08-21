import { useLocation, useNavigate } from "react-router-dom";
import cars from "../data/cars";
import { useState } from "react";
import Navbar from "../Components/Navbar";

export default function Booking() {
  const location = useLocation();
  const navigate = useNavigate();

  // Get car ID from query param
  const queryParams = new URLSearchParams(location.search);
  const carId = queryParams.get("car");

  // Find the selected car
  const selectedCar = cars.find((c) => String(c.id) === String(carId));

  // Booking form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    date: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedCar) return;
    alert(
      `Booking confirmed for ${selectedCar.name}\nName: ${formData.name}\nEmail: ${formData.email}\nDate: ${formData.date}`
    );
    navigate("/store"); 
  };

  //  If no car selected
  if (!selectedCar) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#FF465F] via-[#7A1E35] to-[#0D0D0D] text-white">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">No car selected yet</h2>
          <button
            onClick={() => navigate("/store")}
            className="px-6 py-3 rounded-full bg-gradient-to-r from-[#FF465F] to-[#7A1E35] hover:opacity-90 shadow-lg shadow-[#FF465F]/40 font-semibold"
          >
            Go Back to Store
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FF465F] via-[#7A1E35] to-[#0D0D0D]">
        <Navbar/>
    <div className=" text-white flex flex-col items-center px-6 py-12">
      <h1 className="text-5xl md:text-7xl font-extrabold mb-12 bg-gradient-to-r from-[#fff6f7] via-[#FF6B81] to-[#ffffff] bg-clip-text text-transparent">
        Book Your Ride
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl w-full">
        {/* Booking Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-lg border border-white/20"
        >
          <h2 className="text-2xl font-bold mb-6">Enter Your Details</h2>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full mb-4 p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#FF465F]"
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full mb-4 p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#FF465F]"
          />

          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
            className="w-full mb-6 p-3 rounded-lg bg-white/20 text-white focus:outline-none focus:ring-2 focus:ring-[#FF465F]"
          />

          <button
            type="submit"
            className="w-full px-6 py-3 rounded-full bg-gradient-to-r from-[#FF465F] to-[#7A1E35] cursor-pointer hover:opacity-90 shadow-lg shadow-[#FF465F]/40 font-semibold"
          >
            Confirm Booking
          </button>
        </form>

        {/* Car Details */}
        <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-lg border border-white/20 flex flex-col items-center">
          <img
            src={selectedCar.img}
            alt={selectedCar.name}
            className="rounded-xl w-full h-64 object-cover mb-6"
          />
          <h3 className="text-3xl font-bold mb-2">{selectedCar.name}</h3>
          <p className="text-lg text-gray-300 mb-4">{selectedCar.price}</p>
        </div>
      </div>
    </div>
    </div>
  );
}
