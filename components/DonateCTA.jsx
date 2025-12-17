export default function DonateCTA() {
  return (
    <section className="py-24 bg-gradient-to-r from-yellow-50 to-orange-50 text-center">
      <h2 className="text-4xl font-serif">Support Noble Values</h2>
      <p className="mt-4 text-gray-700">
        Your contribution helps spread moral education and unity.
      </p>

      <div className="mt-8 flex justify-center gap-6">
        <button className="bg-black text-white px-8 py-4 rounded-full">
          Donate Now
        </button>
        <div className="bg-white p-4 rounded-xl shadow">
          <p className="text-sm">Quick UPI Payment</p>
        </div>
      </div>

      <p className="mt-6 text-sm text-gray-600">
        Secure Payment • Tax Deductible • 100% Transparent
      </p>
    </section>
  );
}
