'use client'

import { motion } from 'framer-motion'
import { FaBookOpen, FaSearch, FaGlobe, FaHistory, FaUserGraduate } from 'react-icons/fa'
import { useState } from 'react'

export default function AtlaspediaPage() {
  const [query, setQuery] = useState('')

  return (
    <main className="text-slate-900 bg-slate-100">
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur shadow px-8 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold flex items-center gap-2">
          <FaBookOpen className="text-slate-700" /> Atlaspedia
        </h1>
        <div className="flex items-center gap-4">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search knowledge…"
            className="border px-4 py-2 rounded-lg text-sm"
          />
          <FaSearch className="text-slate-500" />
        </div>
      </nav>

      {/* HERO */}
      <section
      className="min-h-screen  flex  items-center justify-center bg-cover bg-center
      bg-[url('https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d')]">
  
        <div className="bg-white/80 backdrop-blur-lg p-12 rounded-3xl max-w-3xl text-center shadow-2xl">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-extrabold mb-6"
          >
            Knowledge, Curated for Humans
          </motion.h2>
          <p className="text-lg text-slate-700">
            Atlaspedia is a modern, visual-first knowledge hub inspired by encyclopedias —
            redesigned for clarity, curiosity, and discovery.
          </p>
        </div>
      </section>

      {/* CONTENT GRID */}
      <section className="py-24 max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        {[{
          icon: <FaGlobe />,
          title: 'World & Geography',
          text: 'Explore countries, cultures, landscapes, and global connections with visual depth.',
          img: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1',
        }, {
          icon: <FaHistory />,
          title: 'History & Civilizations',
          text: 'Dive into timelines, revolutions, empires, and defining moments of humanity.',
          img: 'https://images.unsplash.com/photo-1461360370896-922624d12aa1',
        }, {
          icon: <FaUserGraduate />,
          title: 'Science & Learning',
          text: 'From physics to philosophy — concepts explained clearly and visually.',
          img: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d',
        }].map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -8 }}
            className="bg-white rounded-2xl shadow overflow-hidden"
          >
            <img src={item.img} alt={item.title} className="h-48 w-full object-cover" />
            <div className="p-6">
              <h3 className="text-xl font-semibold flex items-center gap-2 mb-3">
                {item.icon} {item.title}
              </h3>
              <p className="text-slate-600">{item.text}</p>
            </div>
          </motion.div>
        ))}
      </section>

      {/* FEATURE ARTICLE */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <motion.img
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa"
            alt="Featured topic"
            className="rounded-3xl shadow-xl"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
          />
          <div>
            <h2 className="text-4xl font-bold mb-6">Featured Article: The Internet</h2>
            <p className="text-slate-700 leading-relaxed">
              The Internet is a global system of interconnected computer networks that has
              transformed communication, knowledge sharing, and society itself. Atlaspedia
              presents such topics with structured clarity and visual storytelling.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 text-center text-sm text-slate-600 bg-slate-300">
        © {new Date().getFullYear()} Atlaspedia — A Living Knowledge Project - digitalized by riffat ismail
      </footer>
    </main>
  )
}
