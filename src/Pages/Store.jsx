import { motion } from "framer-motion";
import cars from "../data/cars.json";
import { useNavigate } from "react-router-dom";
import Navbar from "../Components/Navbar";

export default function Store() {
  const navigate = useNavigate();

  
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15, 
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FF465F] via-[#7A1E35] to-[#0D0D0D]">
      <Navbar />

      <div className="text-white flex flex-col items-center">
       
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-extrabold mt-10 text-center tracking-wide"
        >
          <span className="bg-gradient-to-r from-white via-[#FF6B81] to-[#ffffff] bg-clip-text text-transparent">
            Our Store
          </span>
        </motion.h1>

        {/* Store Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-16 px-6 md:px-20 w-full max-w-7xl"
        >
          {cars.map((car) => (
            <motion.div
              key={car.id}
              variants={item}
              className="p-6 rounded-2xl bg-white/10 backdrop-blur-lg shadow-lg border border-white/20 hover:border-[#FF465F] hover:scale-105 transition-transform duration-300"
            >
              <img
                src={car.img}
                alt={car.name}
                loading="lazy" 
                className="rounded-xl w-full h-48 object-cover mb-4"
              />
              <h3 className="text-2xl font-semibold">{car.name}</h3>
              <p className="text-lg text-gray-300 mb-4">{car.price}</p>

            
              <button
                onClick={() => navigate(`/booking?car=${car.id}`)}
                className="w-full px-6 py-3 rounded-full bg-gradient-to-r from-[#FF465F] to-[#7A1E35] cursor-pointer hover:opacity-90 hover:border-2 hover:border-[#FF465F] shadow-lg shadow-[#FF465F]/40 font-semibold"
              >
                Book Now
              </button>
            </motion.div>
          ))}
        </motion.div>

       
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-20 mb-20"
        >
          <button className="px-10 py-4 rounded-2xl bg-gradient-to-br from-[#FF465F] via-[#ba0340] to-[#FF465F] hover:opacity-90 shadow-lg shadow-[#FF465F]/40 text-lg font-semibold">
            Coming Soon ...
          </button>
        </motion.div>
      </div>
    </div>
  );
}
