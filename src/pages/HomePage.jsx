import HeroSection from "../components/shared/HeroSection";
import SearchBar from "../components/shared/SearchBar";
import ListingCard from "../components/shared/ListingCard";

import listings from "../data/listings";

export default function HomePage() {
  return (
    <div>
      
      {/* Hero */}
      <HeroSection />

      {/* Search */}
      <section className="-mt-16 relative z-20 px-4">
        <div className="max-w-6xl mx-auto">
          <SearchBar />
        </div>
      </section>

      {/* Featured Listings */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="text-ocean font-semibold mb-2">
              Featured Destinations
            </p>

            <h2 className="text-4xl font-bold text-deep">
              Popular Experiences
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {listings.map((listing) => (
            <ListingCard
              key={listing.id}
              listing={listing}
            />
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4">
          
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-deep mb-4">
              Why Choose Pwani Booking?
            </h2>

            <p className="text-gray-600 max-w-2xl mx-auto">
              Experience seamless tourism booking across Kenya’s most beautiful coastal destinations.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-4">
                Verified Resorts
              </h3>

              <p className="text-gray-600">
                Trusted accommodations and experiences verified by our team.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-4">
                Instant Booking
              </h3>

              <p className="text-gray-600">
                Book beach adventures quickly with secure online confirmation.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-4">
                Local Experiences
              </h3>

              <p className="text-gray-600">
                Discover authentic coastal experiences guided by local experts.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}