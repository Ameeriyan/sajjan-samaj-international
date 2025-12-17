export default function Initiatives() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        
        <h2 className="text-4xl font-serif text-center">
          Our Noble Initiatives
        </h2>
        <p className="text-center text-gray-600 mt-4">
          Transforming communities through education, social reform, and spiritual guidance
        </p>

        <div className="mt-16 grid md:grid-cols-3 gap-8">
          
          <div className="relative rounded-2xl overflow-hidden shadow-lg">
            <img src="/images/education.jpg" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-black/50 p-6 flex flex-col justify-end text-white">
              <span className="bg-teal-600 px-3 py-1 rounded-full text-xs w-fit">Education</span>
              <h3 className="text-2xl mt-3 font-semibold">Moral Education for All</h3>
              <p className="mt-2 text-sm">
                Providing scriptural and moral education across communities.
              </p>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden shadow-lg">
            <img src="/images/unity.jpg" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-black/50 p-6 flex flex-col justify-end text-white">
              <span className="bg-green-600 px-3 py-1 rounded-full text-xs w-fit">Unity</span>
              <h3 className="text-2xl mt-3 font-semibold">Interfaith Harmony</h3>
              <p className="mt-2 text-sm">
                Building bridges across religions and cultures.
              </p>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden shadow-lg">
            <img src="/images/reform.jpg" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-black/50 p-6 flex flex-col justify-end text-white">
              <span className="bg-pink-600 px-3 py-1 rounded-full text-xs w-fit">Reform</span>
              <h3 className="text-2xl mt-3 font-semibold">Social Reform</h3>
              <p className="mt-2 text-sm">
                Creating positive social change worldwide.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
