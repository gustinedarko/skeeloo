import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Home() {
  const [activeFaq, setActiveFaq] = useState(null);

  const faqs = [
    {
      question: "Who is this artist?",
      answer:
        "This is a young upcoming drill artist bringing raw energy, real stories, and heavy street influence into the music scene.",
    },
    {
      question: "Where can I listen to the music?",
      answer:
        "All major platforms including Spotify, Apple Music, Audiomack, and YouTube.",
    },
    {
      question: "Is the artist available for bookings?",
      answer:
        "Yes. You can reach out through the contact section or via management email.",
    },
    {
      question: "Are there merch items available?",
      answer:
        "Limited edition merch drops are announced regularly. Stay locked in.",
    },
  ];

  return (
    <>
      <Navbar />

      {/* ================= HERO SECTION ================= */}
      <section className="relative w-full h-screen overflow-hidden bg-black">
        {/* Animated background */}
        <motion.div
          className="absolute inset-0 bg-[url('/dummy-artist-bg.jpg')] bg-cover bg-center"
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 8, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-black/70" />

        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <motion.h1
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-7xl font-extrabold text-white tracking-wide"
          >
            KXNG DRILLER
          </motion.h1>

          <motion.p
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-4 text-gray-300 max-w-xl"
          >
            Raw drill sound. Street stories. Unfiltered energy.
          </motion.p>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="mt-8 bg-violet-600 hover:bg-violet-700 text-white px-8 py-4 rounded-full font-semibold"
          >
            Listen Now
          </motion.button>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section className="bg-neutral-950 text-white py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ x: -80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">About The Artist</h2>
            <p className="text-gray-400 leading-relaxed">
              Born from the streets, KXNG DRILLER uses drill music as a weapon
              for storytelling. Every bar reflects real-life struggles,
              ambition, and survival.
            </p>
          </motion.div>

          <motion.div
            initial={{ x: 80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="h-80 bg-[url('/dummy-about.jpg')] bg-cover bg-center rounded-xl"
          />
        </div>
      </section>

      {/* ================= LATEST RELEASES ================= */}
      <section className="bg-black py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-white text-4xl font-bold mb-12">
            Latest Releases
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <motion.div
                key={item}
                whileHover={{ y: -10 }}
                className="bg-neutral-900 rounded-xl overflow-hidden"
              >
                <div className="h-48 bg-[url('/dummy-track.jpg')] bg-cover bg-center" />
                <div className="p-6">
                  <h3 className="text-white font-semibold text-lg">
                    Drill Anthem {item}
                  </h3>
                  <p className="text-gray-400 text-sm mt-2">
                    Single • 2026
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= VIDEO PROMO ================= */}
      <section className="bg-neutral-950 py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-white text-4xl font-bold mb-8">
            Latest Music Video
          </h2>
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="aspect-video bg-[url('/dummy-video.jpg')] bg-cover bg-center rounded-xl flex items-center justify-center"
          >
            <button className="bg-violet-600 px-8 py-4 rounded-full text-white font-bold">
              ▶ Play
            </button>
          </motion.div>
        </div>
      </section>

      {/* ================= MERCH ================= */}
      <section className="bg-black py-24 px-6">
        <div className="max-w-6xl mx-auto text-white text-center">
          <h2 className="text-4xl font-bold mb-6">Official Merch</h2>
          <p className="text-gray-400 mb-10">
            Limited drops. No restocks.
          </p>

          <motion.button
            whileHover={{ scale: 1.1 }}
            className="border border-violet-500 px-10 py-4 rounded-full"
          >
            Shop Merch
          </motion.button>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="bg-neutral-950 py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-white text-4xl font-bold mb-10">FAQs</h2>

          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border-b border-neutral-800 py-4"
            >
              <button
                onClick={() =>
                  setActiveFaq(activeFaq === index ? null : index)
                }
                className="w-full flex justify-between items-center text-white text-left"
              >
                <span className="font-medium">{faq.question}</span>
                <span>{activeFaq === index ? "−" : "+"}</span>
              </button>

              <AnimatePresence>
                {activeFaq === index && (
                  <motion.p
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="text-gray-400 mt-3 overflow-hidden"
                  >
                    {faq.answer}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}