import {
  Heart,
  Users,
  Lightbulb,
  Scale,
  ShieldCheck,
  HandHeart,
} from "lucide-react";

export default function CoreValues() {
  const values = [
    {
      icon: Heart,
      title: "Compassion",
      desc: "Treating every human being with kindness, empathy, and respect.",
    },
    {
      icon: Users,
      title: "Unity",
      desc: "Building harmony beyond religion, caste, and culture.",
    },
    {
      icon: Lightbulb,
      title: "Wisdom",
      desc: "Encouraging moral, spiritual, and intellectual growth.",
    },
    {
      icon: Scale,
      title: "Justice",
      desc: "Standing for fairness, truth, and righteousness in society.",
    },
    {
      icon: ShieldCheck,
      title: "Integrity",
      desc: "Living with honesty, accountability, and noble character.",
    },
    {
      icon: HandHeart,
      title: "Service",
      desc: "Selfless service for the upliftment of humanity.",
    },
  ];

  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-orange-500 font-semibold tracking-wide">
            OUR VALUES
          </p>
          <h2 className="text-4xl font-bold mt-3">
            Core Values That Guide Us
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            These principles form the foundation of Sajjan Samaj’s mission
            and inspire every initiative we undertake.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {values.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-lg transition"
              >
                {/* Icon */}
                <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-orange-100 text-orange-600 mb-6">
                  <Icon size={26} />
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold mb-3">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
