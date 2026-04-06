import React, { useState } from "react";
import { motion } from "framer-motion";

export default function BitterrootAutomation() {
  const [formData, setFormData] = useState({ name: "", phone: "", business: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch("https://hook.us2.make.com/7ke5so57vf1uhksj7gtcx96chsxjv4mx", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    alert("Your AI receptionist will call you shortly.");
  };

  return (
    <div className="bg-white text-[#1a1a1a] font-sans">

      {/* NAVBAR */}
      <nav className="w-full flex justify-between items-center px-6 py-4 border-b border-gray-200 bg-white/80 backdrop-blur sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="Bitterroot Automation" className="h-10 w-auto" />
          <span className="font-semibold tracking-wide">Bitterroot Automation</span>
        </div>

        <div className="text-sm md:text-base font-medium">
          <a href="tel:4065409358" className="px-5 py-2 rounded-xl bg-gradient-to-r from-yellow-600 to-yellow-400 text-black shadow hover:scale-105 transition">
            Call: 406-540-9358
          </a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.15),transparent_60%)]"></div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-7xl font-bold tracking-tight"
        >
          Bitterroot Automation
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6 text-lg md:text-xl text-gray-600 max-w-2xl"
        >
          Elevating small businesses through intelligent voice automation.
          <br />
          A refined, always-on customer experience — without the overhead.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-10"
        >
          <button className="px-10 py-4 bg-gradient-to-r from-yellow-600 to-yellow-400 text-black font-semibold rounded-2xl shadow-xl hover:scale-105 transition">
            Request Your AI Receptionist
          </button>
        </motion.div>
      </section>

      {/* TRUST BAR */}
      <section className="py-12 border-y border-gray-200 text-center text-gray-500 text-sm tracking-wide">
        Trusted by local service businesses, contractors, clinics, and growing teams
      </section>

      {/* SERVICES */}
      <section className="py-28 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-semibold text-center mb-16">Capabilities</h2>

        <div className="grid md:grid-cols-3 gap-10">
          {[
            "AI Receptionists",
            "Smart Appointment Booking",
            "CRM & System Integration",
            "Lead Qualification",
            "24/7 Call Handling",
            "Automated Follow-Ups",
          ].map((service, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -6 }}
              className="p-8 rounded-3xl border border-gray-200 bg-white shadow-md hover:shadow-xl transition"
            >
              <h3 className="text-xl font-semibold mb-4">{service}</h3>
              <p className="text-gray-600 leading-relaxed">
                Purpose-built voice agents that operate with precision,
                professionalism, and consistency — ensuring every opportunity
                is captured.
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEATURE STRIP */}
      <section className="py-24 px-6 bg-gradient-to-r from-[#faf7ef] to-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-semibold mb-6">Your Business, Always Available</h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Never miss another call. Never lose another lead. Your AI agent
            answers instantly, responds intelligently, and converts inquiries
            into booked opportunities — day or night.
          </p>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-28 px-6 max-w-5xl mx-auto text-center">
        <h2 className="text-4xl font-semibold mb-8">Crafted for Small Business Owners</h2>
        <p className="text-gray-600 text-lg leading-relaxed">
          Bitterroot Automation brings enterprise-grade automation into reach
          for independent operators and growing businesses. We design systems
          that feel human, perform reliably, and scale effortlessly — giving
          you the advantage of a full-time front office without the cost.
        </p>
      </section>

      {/* CASE STUDIES */}
      <section className="py-28 px-6 bg-[#fafafa]">
        <h2 className="text-4xl font-semibold text-center mb-16">Proven Outcomes</h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
          {[
            {
              title: "Home Services Company",
              result: "43% increase in booked appointments",
            },
            {
              title: "Medical Practice",
              result: "Eliminated missed calls entirely",
            },
            {
              title: "Local Contractor",
              result: "2x increase in lead conversions",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.02 }}
              className="p-8 rounded-3xl border border-gray-200 bg-white shadow-md"
            >
              <h3 className="text-xl font-semibold mb-4">{item.title}</h3>
              <p className="text-gray-600">{item.result}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FORM */}
      <section className="py-28 px-6">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-semibold">Experience It Yourself</h2>
          <p className="text-gray-600 mt-4">
            Enter your details and receive a live call from your future AI
            receptionist.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="max-w-xl mx-auto grid gap-6">
          <input
            name="name"
            placeholder="Your Name"
            onChange={handleChange}
            className="p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-yellow-500 outline-none"
          />
          <input
            name="phone"
            placeholder="Phone Number"
            onChange={handleChange}
            className="p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-yellow-500 outline-none"
          />
          <input
            name="business"
            placeholder="Business Name"
            onChange={handleChange}
            className="p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-yellow-500 outline-none"
          />

          <button className="py-4 bg-gradient-to-r from-yellow-600 to-yellow-400 text-black rounded-xl font-semibold shadow-lg hover:scale-105 transition">
            Request My AI Call
          </button>
        </form>
      </section>

      {/* FOOTER */}
      <footer className="py-12 text-center text-gray-400 border-t border-gray-200">
        <div className="mb-2">© 2026 Bitterroot Automation — Crafted with precision</div>
        <div className="text-sm">406-540-9358</div>
      </footer>
    </div>
  );
}
