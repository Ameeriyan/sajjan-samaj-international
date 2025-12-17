export default function Testimonials() {
  const people = [
    {
      name: "Priya Sharma",
      role: "Community Leader",
      text: "Sajjan Samaj transformed our community through moral education.",
    },
    {
      name: "Rajesh Kumar",
      role: "Volunteer",
      text: "Being part of this movement gave my life purpose.",
    },
    {
      name: "Dr. Meera Patel",
      role: "Educator",
      text: "Interfaith unity programs created harmony across communities.",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-serif">Voices of Transformation</h2>
        <p className="text-gray-600 mt-4">
          Real stories from our community members
        </p>

        <div className="mt-16 grid md:grid-cols-3 gap-8">
          {people.map((p, i) => (
            <div key={i} className="p-8 rounded-xl shadow-md bg-gray-50">
              <p className="italic text-gray-700">“{p.text}”</p>
              <p className="mt-6 font-semibold">{p.name}</p>
              <p className="text-sm text-gray-500">{p.role}</p>
              <div className="mt-3 text-yellow-400">★★★★★</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
