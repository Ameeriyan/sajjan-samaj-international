export default function Navbar() {
  return (
    <header className="w-full bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold">
            SS
          </div>
          <div>
            <p className="font-semibold">Sajjan Samaj</p>
            <p className="text-xs text-gray-500">Noble Values • Unity • Peace</p>
          </div>
        </div>

        <nav className="hidden md:flex gap-6 text-sm font-medium">
          <a href="#" className="text-orange-600">Home</a>
          <a href="#">About</a>
          <a href="#">Projects</a>
          <a href="#">Books</a>
          <a href="#">Events</a>
          <a href="#">Gallery</a>
          <a href="#">Social Media</a>
          <a href="#">Donate</a>
          <a href="#">Volunteer</a>
          <a href="#">Contact</a>
        </nav>

      </div>
    </header>
  );
}
