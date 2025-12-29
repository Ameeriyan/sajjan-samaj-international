import Link from "next/link";
import { Youtube, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-[#0b1b2b] to-[#07101d] text-gray-300 overflow-hidden">

      {/* BACKGROUND WATERMARK */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <h1 className="text-[10rem] md:text-[14rem] font-serif font-bold tracking-widest text-white opacity-[0.03] select-none">
          SAJJAN SAMAJ
        </h1>
      </div>

      {/* MAIN FOOTER CONTENT */}
      <div className="relative max-w-7xl mx-auto px-6 py-20 grid gap-14 md:grid-cols-4 z-10">

        {/* Logo + Description */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold">
              SS
            </div>
            <div>
              <p className="text-white font-semibold">Sajjan Samaj</p>
              <p className="text-xs text-gray-400">Building Noble Society</p>
            </div>
          </div>

          <p className="text-sm leading-relaxed">
            Promoting unity across religions through moral education,
            social reform, and spreading noble values for global peace
            and spiritual growth.
          </p>
        </div>

        {/* Explore */}
        <div>
          <h4 className="text-white font-semibold mb-5">Explore</h4>
          <ul className="space-y-3 text-sm">
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/projects">Projects</Link></li>
            <li><Link href="/events">Events</Link></li>
            <li><Link href="/books">Books</Link></li>
            <li><Link href="/volunteer">Volunteer</Link></li>
          </ul>
        </div>

        {/* Follow Us */}
        <div>
          <h4 className="text-white font-semibold mb-5">Follow Us</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-3"><Youtube size={16} /> YouTube Channel</li>
            <li className="flex items-center gap-3"><Instagram size={16} /> Instagram</li>
            <li className="flex items-center gap-3"><Facebook size={16} /> Facebook</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-white font-semibold mb-5">Stay Updated</h4>
          <p className="text-sm mb-4">
            Get monthly impact reports and updates
          </p>

          <div className="flex bg-white/10 rounded overflow-hidden">
            <input
              type="email"
              placeholder="Your email"
              className="w-full px-4 py-2 bg-transparent text-sm text-white focus:outline-none"
            />
            <button className="px-4 bg-[#0f9a8c] text-white">
              →
            </button>
          </div>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="relative z-10 border-t border-white/10 py-6 text-center text-xs text-gray-400">
        © 2024 Sajjan Samaj. All rights reserved. Spreading noble values worldwide.
      </div>

    </footer>
  );
}
