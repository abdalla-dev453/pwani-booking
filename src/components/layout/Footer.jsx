export default function Footer() {
  return (
    <footer className="bg-deep text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12 grid gap-8 md:grid-cols-3">
        
        <div>
          <h2 className="text-2xl font-bold mb-4">
        <span><img src="./logo.jpeg" alt="" className="rounded-xl h-12 w-12 flex flex-start" /></span>

            Pwani Booking
          </h2>

          <p className="text-gray-300">
            Discover the beauty of coastal Kenya —
            resorts, snorkeling, safaris, and beach adventures.
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-4">
            Quick Links
          </h3>

          <ul className="space-y-2 text-gray-300">
            <li>Home</li>
            <li>Listings</li>
            <li>Dashboard</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4">
            Contact
          </h3>

          <p className="text-gray-300">
            Diani Beach, Kwale County
          </p>

          <p className="text-gray-300 mt-2">
            info@pwanibooking.co.ke <br />
            msema@gmail.com
          </p>
        </div>
      </div>

      <div className="border-t border-gray-700 text-center py-4 text-sm text-gray-400">
        © 2026 Pwani Booking. All rights reserved.
      </div>
    </footer>
  );
}