import Image from "next/image";

export default function AboutHero() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
      
      <div>
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900">
          About Sajjan Samaj
        </h1>

        <p className="mt-6 text-gray-600 leading-relaxed">
          Founded on the principles of unity, compassion, and moral excellence,
          Sajjan Samaj has been a beacon of hope for communities seeking spiritual
          growth and social harmony.
        </p>

        <p className="mt-4 text-gray-600 leading-relaxed">
          Since our inception, we have dedicated ourselves to building bridges
          across religious divides and fostering an environment where noble
          values can flourish.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Image src="/images/about/about1.jpg" width={400} height={300} className="rounded-xl" />
        <Image src="/images/about/about2.jpg" width={400} height={300} className="rounded-xl" />
        <Image src="/images/about/about3.jpg" width={400} height={300} className="rounded-xl col-span-2" />
      </div>

    </section>
  );
}
