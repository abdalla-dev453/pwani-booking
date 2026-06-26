import { useEffect, useMemo, useState } from "react";
import { getAllListings } from "../services/listingService";
import ListingCard from "../components/shared/ListingCard";
import FilterPanel from "../components/shared/FilterPanel";
import EmptyState from "../components/shared/EmptyState";
import Loader from "../components/ui/Loader";

const ListingsPage = () => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [filters, setFilters] = useState({
    search: "",
    category: "",
    minPrice: "",
    maxPrice: "",
  });

  // Fetch listings safely
  useEffect(() => {
    let isMounted = true;

    const fetchListings = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getAllListings();

        if (!isMounted) return;

        // Defensive Check: Ensure the data format is truly a loopable array
        if (Array.isArray(data)) {
          setListings(data);
        } else {
          console.error("API response is not an array:", data);
          setError("Received unexpected format from listings server.");
        }
      } catch (err) {
        if (!isMounted) return;
        console.error("Listings fetch intercept caught an error:", err);
        setError("Failed to load listings. Please verify your connection.");
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchListings();

    return () => {
      isMounted = false;
    };
  }, []);

  // Safe Defensively-Chained Filtering Layout [1]
  const filteredListings = useMemo(() => {
    // Return early if state falls back out of array format
    if (!Array.isArray(listings)) return [];

    return listings.filter((listing) => {
      if (!listing) return false;

      // Optional chaining (?.) and default fallbacks prevents undefined property crashes [1]
      const listingTitle = listing.title || "";
      const matchesSearch = listingTitle
        .toLowerCase()
        .includes((filters.search || "").toLowerCase());

      const matchesCategory =
        !filters.category ||
        listing.category === filters.category;

      // Parse price to numeric safely, fallback to 0 if absent
      const listingPrice = Number(listing.price) || 0;

      const matchesMin =
        !filters.minPrice ||
        listingPrice >= Number(filters.minPrice);

      const matchesMax =
        !filters.maxPrice ||
        listingPrice <= Number(filters.maxPrice);

      return matchesSearch && matchesCategory && matchesMin && matchesMax;
    });
  }, [filters, listings]);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero */}
      <section className="bg-deep text-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-5xl font-bold mb-4">Explore Experiences</h1>
          <p className="text-gray-300 text-lg">
            Discover unforgettable coastal adventures.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <FilterPanel filters={filters} setFilters={setFilters} />

        {/* Loading Spinner Area */}
        {loading && <Loader />}

        {/* Error Notification Alert Block */}
        {!loading && error && (
          <div className="bg-red-50 border border-red-200 text-red-600 p-5 rounded-2xl mb-8 font-medium shadow-sm">
            <p className="flex items-center gap-2">
              <span>#</span> {error}
            </p>
          </div>
        )}

        {/* Empty Result Feedback State */}
        {!loading && !error && filteredListings.length === 0 && (
          <EmptyState message="No listings found matching your criteria." />
        )}

        {/* Active Item Grid Render Display */}
        {!loading && !error && filteredListings.length > 0 && (
          <>
            <div className="mb-8">
              <p className="text-gray-500 font-medium">
                {filteredListings.length} experience
                {filteredListings.length === 1 ? "" : "s"} found
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredListings.map((listing) => (
                <ListingCard key={listing.id || listing._id} listing={listing} />
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
};

export default ListingsPage;
