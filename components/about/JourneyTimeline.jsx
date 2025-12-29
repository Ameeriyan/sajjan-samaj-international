export default function JourneyTimeline() {
  const journey = [
    {
      year: "2015",
      title: "Foundation Laid",
      description:
        "Sajjan Samaj was established with a vision to promote noble values, unity, and peace in society.",
    },
    {
      year: "2017",
      title: "First National Outreach",
      description:
        "Organized awareness programs and community initiatives across multiple states in India.",
    },
    {
      year: "2019",
      title: "Educational Mission",
      description:
        "Launched educational initiatives, publications, and value-based learning programs.",
    },
    {
      year: "2021",
      title: "Global Expansion",
      description:
        "Extended activities internationally, connecting volunteers and members worldwide.",
    },
    {
      year: "2024",
      title: "Digital Transformation",
      description:
        "Introduced digital platforms, social media outreach, and global engagement tools.",
    },
  ];

  return (
    <section className="bg-[#f8fafc] py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="text-center mb-20">
          <p className="text-orange-500 font-semibold tracking-wide">
            OUR JOURNEY
          </p>
          <h2 className="text-4xl font-bold mt-3">
            The Path of Sajjan Samaj
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            A timeline of growth, impact, and commitment towards building a
            noble and harmonious society.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className="absolute left-1/2 top-0 h-full w-[2px] bg-gray-200 -translate-x-1/2" />

          <div className="space-y-16">
            {journey.map((item, index) => (
              <div
                key={index}
                className={`relative flex items-center ${
                  index % 2 === 0 ? "justify-start" : "justify-end"
                }`}
              >
                {/* Card */}
                <div className="w-full md:w-[45%] bg-white p-8 rounded-xl shadow-md">
                  <span className="inline-block text-sm font-semibold text-orange-600 mb-2">
                    {item.year}
                  </span>
                  <h3 className="text-xl font-semibold mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Dot */}
                <div className="absolute left-1/2 w-4 h-4 bg-orange-500 rounded-full -translate-x-1/2 border-4 border-white shadow" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
