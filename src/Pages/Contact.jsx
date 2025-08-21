import { motion } from "framer-motion";
import Navbar from "../Components/Navbar";

export default function Contact() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-[#FF465F] via-[#7A1E35] to-[#0D0D0D]">
            <Navbar />
            <div className=" text-white flex flex-col items-center px-6 md:px-20">
               
                <motion.h1
                    initial={{ opacity: 0, y: -40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-5xl md:text-7xl font-extrabold mt-10 text-center tracking-wide"
                >
                    <span className="bg-gradient-to-r from-[#fff6f7] via-[#FF6B81] to-[#ffffff] bg-clip-text text-transparent">
                        Contact Us
                    </span>
                </motion.h1>

                <p className="text-gray-300 mt-4 text-center max-w-2xl">
                    Have questions or want to book your dream car? Reach out to us anytime – we’re here to help
                </p>

                {/* Contact Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-16 w-full max-w-6xl">

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-lg border border-white/20"
                    >
                        <h2 className="text-2xl font-semibold mb-6">Send us a Message</h2>
                        <form className="flex flex-col gap-5">
                            <input
                                type="text"
                                placeholder="Your Name"
                                className="p-4 rounded-lg bg-white/5 border border-gray-400/30 focus:border-[#FF465F] outline-none"
                            />
                            <input
                                type="email"
                                placeholder="Your Email"
                                className="p-4 rounded-lg bg-white/5 border border-gray-400/30 focus:border-[#FF465F] outline-none"
                            />
                            <textarea
                                placeholder="Your Message"
                                rows="7"
                                className="p-4 rounded-lg bg-white/5 border border-gray-400/30 focus:border-[#FF465F] outline-none"
                            />
                            <button
                                type="submit"
                                className="px-6 py-3 rounded-lg bg-gradient-to-r from-[#FF465F] to-[#7A1E35] hover:opacity-90 shadow-lg shadow-[#FF465F]/40 font-semibold"
                            >
                                Send Message
                            </button>
                        </form>
                    </motion.div>

                    {/* Company Info */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="flex flex-col gap-8"
                    >
                        {/* Info Cards */}
                        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl shadow-lg border border-white/20">
                            <h3 className="text-2xl font-semibold mb-2">Address</h3>
                            <p className="text-gray-300">123 Sakchi, Jamshedpur, India</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl shadow-lg border border-white/20">
                            <h3 className="text-2xl font-semibold mb-2"> Phone</h3>
                            <p className="text-gray-300">+91 12345 67890</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl shadow-lg border border-white/20">
                            <h3 className="text-2xl font-semibold mb-2"> Email</h3>
                            <p className="text-gray-300">kunal@carstore.com</p>
                        </div>
                        {/* Business Hours */}
                        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl shadow-lg border border-white/20">
                            <h3 className="text-2xl font-semibold mb-2"> Business Hours</h3>
                            <p className="text-gray-300">Mon - Sat: 9:00 AM – 7:00 PM</p>
                            <p className="text-gray-300">Sun: Closed</p>
                        </div>

                    </motion.div>
                </div>

               
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="mt-16 mb-20 text-center"
                >
                    <p className="text-gray-400">We’ll get back to you within 24 hours 🚀</p>
                </motion.div>
            </div>
        </div>
    );
}
