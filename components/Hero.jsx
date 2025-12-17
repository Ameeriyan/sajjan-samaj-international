export default function Hero() {
  return (
    <section className="relative h-[85vh] flex items-center text-white">
      
      <img
        src="/images/hero.jpg"
        alt="Hero"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative max-w-7xl mx-auto px-6">
        <h1 className="text-5xl md:text-6xl font-serif leading-tight">
          World Peace <br />
          <span className="italic">Thrives Where</span> <br />
          Virtues Prevail
        </h1>

        <p className="mt-6 max-w-xl text-lg">
          Join our global movement for social reform, moral education, and unity across all religions.
        </p>

        <div className="mt-8 flex gap-4">
          <button className="bg-teal-600 hover:bg-teal-700 px-6 py-3 rounded-full">
            Join Our Movement
          </button>
          <button className="border border-white px-6 py-3 rounded-full">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}
