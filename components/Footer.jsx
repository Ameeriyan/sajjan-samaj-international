export default function Footer() {
  return (
    <footer className="bg-[#0f1b33] text-gray-300 py-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">

        <div>
          <h3 className="text-white text-lg font-semibold">Sajjan Samaj</h3>
          <p className="mt-4 text-sm">
            Building a noble society through unity, education, and peace.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li>About Us</li>
            <li>Projects</li>
            <li>Events</li>
            <li>Books</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold">Follow Us</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li>YouTube</li>
            <li>Instagram</li>
            <li>Facebook</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold">Stay Updated</h4>
          <input
            placeholder="Your email"
            className="mt-4 w-full p-2 rounded text-black"
          />
        </div>

      </div>

      <p className="text-center text-xs text-gray-500 mt-16">
        © 2024 Sajjan Samaj. All rights reserved.
      </p>
    </footer>
  );
}
