import Image from "next/image";

export default function GlobalPresence() {
  return (
    <section className="bg-gray-50 py-24">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <div>
          <p className="text-orange-500 font-semibold tracking-wide">
            GLOBAL PRESENCE
          </p>

          <h2 className="text-4xl font-bold mt-3 mb-6">
            Reaching Communities Worldwide
          </h2>

          <p className="text-gray-600 leading-relaxed mb-4">
            Sajjan Samaj’s mission has crossed borders, touching lives across
            continents through education, service, and moral guidance.
          </p>

          <p className="text-gray-600 leading-relaxed">
            Our presence spans Asia, Europe, Africa, and the Americas,
            fostering unity and noble values globally.
          </p>

          {/* Stats Row (Readdy-style small highlights) */}
          <div className="mt-8 flex gap-8">
            <div>
              <p className="text-3xl font-bold text-orange-500">15+</p>
              <p className="text-sm text-gray-500">Countries</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-orange-500">500+</p>
              <p className="text-sm text-gray-500">Global Events</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-orange-500">50K+</p>
              <p className="text-sm text-gray-500">Lives Impacted</p>
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative w-full h-[420px]">
          <Image
            src="/images/about/global-map.png"
            alt="Global Presence Map"
            fill
            className="object-contain"
            priority
          />

          {/* Location Dots (visual like Readdy) */}
          <span className="absolute top-[38%] left-[45%] w-3 h-3 bg-orange-500 rounded-full"></span>
          <span className="absolute top-[42%] left-[60%] w-3 h-3 bg-orange-500 rounded-full"></span>
          <span className="absolute top-[55%] left-[30%] w-3 h-3 bg-orange-500 rounded-full"></span>
          <span className="absolute top-[48%] left-[70%] w-3 h-3 bg-orange-500 rounded-full"></span>
        </div>

      </div>
    </section>
  );
}
