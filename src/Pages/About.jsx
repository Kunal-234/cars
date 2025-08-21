import { motion } from "framer-motion";
import Navbar from "../Components/Navbar";

export default function About() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-[#FF465F] via-[#7A1E35] to-[#0D0D0D]">
            <Navbar />
            <div className=" text-white px-6 md:px-20 py-12">

            
                <motion.div
                    initial={{ opacity: 0, y: -40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center"
                >
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-wide">
                        <span className="bg-gradient-to-r from-[#ffffff] via-[#FF6B81] to-[#ffffff] bg-clip-text text-transparent">
                            About Us
                        </span>
                    </h1>
                    <p className="text-gray-300 mt-4 max-w-3xl mx-auto">
                        Redefining luxury, one car at a time. We don’t just sell cars — we deliver experiences that last a lifetime.
                    </p>
                </motion.div>

               
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="mt-16 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start"
                >
                    {/* About Me Section */}
                    <div className="bg-white/10 p-6 rounded-2xl shadow-lg border border-white/20">
                        <h2 className="text-3xl font-bold mb-4">
                            About Me
                        </h2>
                        <p className="text-gray-300 leading-relaxed">
                            Hi, I’m Kunal Kumar , the creator of this platform. With a passion for cars and technology,
                            I wanted to build a place where enthusiasts can experience luxury and thrill seamlessly.
                            My goal is to combine sleek design with functionality, ensuring every visitor gets
                            a modern and professional booking experience.
                        </p>
                    </div>

                    {/* Our Story */}
                    <div>
                        <h2 className="text-3xl font-bold mb-4">Our Story</h2>
                        <p className="text-gray-300 leading-relaxed">
                            Founded with a passion for luxury and performance, we started our journey to bring
                            the world’s finest cars closer to people who value thrill, design, and exclusivity.
                            Our mission is simple: to create an unparalleled car buying and booking experience
                            that matches the elegance of the vehicles we offer.
                        </p>
                    </div>
                </motion.div>

               
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
                >
                    <div className="bg-white/10 p-6 rounded-2xl shadow-lg border border-white/20">
                        <h3 className="text-2xl font-bold mb-3">Our Vision</h3>
                        <p className="text-gray-300">
                            To be the most trusted and innovative luxury car booking platform in the industry.
                        </p>
                    </div>
                    <div className="bg-white/10 p-6 rounded-2xl shadow-lg border border-white/20">
                        <h3 className="text-2xl font-bold mb-3">Our Values</h3>
                        <p className="text-gray-300">
                            Transparency, innovation, and customer-first experiences drive everything we do.
                        </p>
                    </div>
                    <div className="bg-white/10 p-6 rounded-2xl shadow-lg border border-white/20">
                        <h3 className="text-2xl font-bold mb-3">Our Mission</h3>
                        <p className="text-gray-300">
                            Delivering unmatched service and luxury cars that define status, thrill, and perfection.
                        </p>
                    </div>
                </motion.div>

               
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="text-center mt-16"
                >
                    <h2 className="text-3xl font-bold mb-4">
                        <span className="bg-gradient-to-r from-[#ffffff] via-[#FF6B81] to-[#ffffff] bg-clip-text text-transparent">
                            Want to Experience Luxury?
                        </span>
                    </h2>
                    <p className="text-gray-300 mb-6">
                        Book your dream car today and feel the difference.
                    </p>
                    <a
                        href="/store"
                        className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#FF465F] to-[#7A1E35] font-semibold hover:opacity-90 shadow-lg shadow-[#FF465F]/40"
                    >
                        Explore Cars
                    </a>
                </motion.div>
            </div>
        </div>
    );
}
