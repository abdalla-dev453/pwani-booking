import { useEffect, useState } from "react";

import {
  getAllListings,
} from "../services/listingService";

import ListingCard from "../components/shared/ListingCard";
import FilterPanel from "../components/shared/FilterPanel";
import EmptyState from "../components/shared/EmptyState";
import Loader from "../components/ui/Loader";

export default function ListingsPage() {
  const [listings, setListings] = useState([]);

  const [filteredListings, setFilteredListings] =
    useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [filters, setFilters] = useState({
    search: "",
    category: "",
    minPrice: "",
    maxPrice: "",
  });

  // Fetch listings
  useEffect(() => {
    const fetchListings = async () => {
      try {
        setLoading(true);

        const data = await getAllListings();

        setListings(data);

        setFilteredListings(data);
      } catch (err) {
        setError(
          "Failed to load listings."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchListings();
  }, []);

  // Filtering
  useEffect(() => {
    const filtered = listings.filter((listing) => {

      const matchesSearch =
        listing.title
          .toLowerCase()
          .includes(filters.search.toLowerCase());

      const matchesCategory =
        !filters.category ||
        listing.category === filters.category;

      const matchesMin =
        !filters.minPrice ||
        listing.price >= Number(filters.minPrice);

      const matchesMax =
        !filters.maxPrice ||
        listing.price <= Number(filters.maxPrice);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesMin &&
        matchesMax
      );
    });

    setFilteredListings(filtered);
  }, [filters, listings]);

  return (
    <div className="bg-gray-50 min-h-screen">
      
      {/* Hero */}
      <section className="bg-deep text-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          
          <h1 className="text-5xl font-bold mb-4">
            Explore Experiences
          </h1>

          <p className="text-gray-300 text-lg">
            Discover unforgettable coastal adventures.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        
        <FilterPanel
          filters={filters}
          setFilters={setFilters}
        />

        {/* Loading */}
        {loading && <Loader />}

        {/* Error */}
        {error && (
          <div className="bg-red-100 text-red-500 p-4 rounded-2xl">
            {error}
          </div>
        )}

        {/* Empty */}
        {!loading &&
          !error &&
          filteredListings.length === 0 && (
            <EmptyState
              message="No listings found."
            />
          )}

        {/* Grid */}
        {!loading &&
          !error &&
          filteredListings.length > 0 && (
            <>
              <div className="mb-8">
                <p className="text-gray-500">
                  {filteredListings.length} listings found
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredListings.map((listing) => (
                  <ListingCard
                    key={listing.id}
                    listing={listing}
                  />
                ))}
              </div>
            </>
          )}
      </section>
    </div>
  );
}