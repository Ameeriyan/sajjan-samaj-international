export default function Stats() {
  const stats = [
    { value: "50,000+", label: "Lives Touched" },
    { value: "25", label: "Books Published" },
    { value: "500+", label: "Events Conducted" },
    { value: "1,200+", label: "Active Volunteers" },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
        {stats.map((item, i) => (
          <div key={i}>
            <p className="text-4xl font-bold text-gray-900">{item.value}</p>
            <p className="mt-2 text-gray-600">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
