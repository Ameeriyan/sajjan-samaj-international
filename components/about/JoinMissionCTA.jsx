import Link from "next/link";

export default function JoinMission() {
  return (
    <section className="w-full bg-[#0f9a8c] text-white">
      <div className="max-w-5xl mx-auto px-6 py-24 text-center">

        <h2 className="text-4xl font-serif font-semibold mb-6">
          Join Our Noble Mission
        </h2>

        <p className="text-lg opacity-90 max-w-3xl mx-auto mb-10">
          Be part of a global movement that's creating positive change through
          moral education, interfaith harmony, and social reform.
        </p>

        <div className="flex justify-center gap-6 flex-wrap">
          <Link
            href="/volunteer"
            className="px-8 py-3 rounded-full bg-white text-[#0f9a8c] font-medium hover:bg-gray-100 transition"
          >
            Become a Volunteer
          </Link>

          <Link
            href="/donate"
            className="px-8 py-3 rounded-full border border-white text-white font-medium hover:bg-white hover:text-[#0f9a8c] transition"
          >
            Support Our Cause
          </Link>
        </div>

      </div>
    </section>
  );
}
