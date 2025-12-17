export default function SocialMedia() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-start">
        
        <div>
          <iframe
            className="w-full aspect-video rounded-xl shadow"
            src="https://www.youtube.com/embed/dQw4w9WgXcQ"
            allowFullScreen
          ></iframe>
          <p className="mt-4 font-semibold">
            Latest: Building Unity Through Noble Values
          </p>
          <button className="mt-4 bg-red-600 text-white px-6 py-3 rounded-full">
            Subscribe to Channel
          </button>
        </div>

        <div className="space-y-6">
          <div className="p-6 bg-white rounded-xl shadow">
            <h4 className="font-semibold">Instagram</h4>
            <p className="text-sm text-gray-600">12.5K followers</p>
            <button className="mt-3 border px-4 py-2 rounded">
              Follow Us
            </button>
          </div>

          <div className="p-6 bg-white rounded-xl shadow">
            <h4 className="font-semibold">Facebook</h4>
            <p className="text-sm text-gray-600">
              Join our upcoming moral education sessions.
            </p>
            <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded">
              Like Page
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
