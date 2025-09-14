import { motion } from "framer-motion";
import { Star, Car, Zap, Shield, Crown, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../Components/Navbar";

export default function WhyChoose() {
    const features = [
        {
            icon: <Car className="w-10 h-10 text-pink-400" />,
            title: "Next-Gen Performance",
            desc: "Experience unmatched speed and precision with cars designed for thrill-seekers.",
        },
        {
            icon: <Shield className="w-10 h-10 text-blue-400" />,
            title: "Safety First",
            desc: "Cutting-edge safety systems to keep every journey worry-free.",
        },
        {
            icon: <Zap className="w-10 h-10 text-yellow-400" />,
            title: "Electric Future",
            desc: "Luxury meets sustainability with high-performance EVs.",
        },
        {
            icon: <Crown className="w-10 h-10 text-purple-400" />,
            title: "Premium Comfort",
            desc: "Crafted interiors with the latest tech for a luxury experience.",
        },
        {
            icon: <Star className="w-10 h-10 text-pink-500" />,
            title: "Award Winning",
            desc: "Recognized worldwide for design, technology, and performance.",
        },
        {
            icon: <Heart className="w-10 h-10 text-red-400" />,
            title: "Customer Love",
            desc: "Trusted by thousands of car enthusiasts around the globe.",
        },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#FF465F] via-[#7A1E35] to-[#300101] text-white">
            <Navbar />
            <div className=" flex flex-col items-center">
                {/* Hero Section */}
                <motion.h1
                    initial={{ opacity: 0, y: -40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-5xl md:text-6xl font-extrabold mt-10 text-center tracking-wide"
                >
                    Why Choose{" "}
                    <span className="bg-gradient-to-r from-[#ffffff] via-[#FF6B81] to-[#ffffff] bg-clip-text text-transparent">
                        Luxury Thrills
                    </span>
                    ?
                </motion.h1>


                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16 px-6 md:px-20 w-full max-w-7xl">
                    {features.map((f, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className="p-6 rounded-2xl bg-white/10 backdrop-blur-lg shadow-lg hover:scale-105 transition-transform border border-white/20"
                        >
                            <div className="mb-4">{f.icon}</div>
                            <h3 className="text-2xl font-semibold mb-2">{f.title}</h3>
                            <p className="text-gray-200">{f.desc}</p>
                        </motion.div>
                    ))}
                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="mt-16 mb-20"
                >
                    <Link to='/store' > <button className="px-8 py-3 rounded-full bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 shadow-lg shadow-pink-500/40 text-lg font-semibold cursor-pointer">
                        Book Your Thrill Ride
                    </button> </Link>
                </motion.div>
            </div>
        </div>
            );
}
