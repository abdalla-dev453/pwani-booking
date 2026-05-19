import {
  useEffect,
  useState,
} from "react";

import {
  Link,
  useParams,
} from "react-router-dom";

import {
  FaMapMarkerAlt,
  FaStar,
} from "react-icons/fa";

import {
  getListingById,
} from "../services/listingService";

import Loader from "../components/ui/Loader";

import ImageGallery from "../components/shared/ImageGallery";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";

export default function ListingDetailPage() {
  const { id } = useParams();

  const [listing, setListing] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {
    const fetchListing = async () => {
      try {
        setLoading(true);

        const data =
          await getListingById(id);

        setListing(data);
      } catch (err) {
        setError(
          "Failed to load listing."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchListing();
  }, [id]);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className="p-10 text-red-500">
        {error}
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="p-10">
        Listing not found.
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-16">
      
      <div className="max-w-7xl mx-auto px-4">
        
        <ImageGallery image={listing.image} />

        <div className="grid lg:grid-cols-3 gap-12 mt-12">
          
          {/* Left */}
          <div className="lg:col-span-2">
            
            <Badge>
              {listing.category}
            </Badge>

            <h1 className="text-5xl font-bold text-deep mt-4 mb-6">
              {listing.title}
            </h1>

            <div className="flex gap-6 text-gray-600 mb-8">
              
              <div className="flex items-center gap-2">
                <FaMapMarkerAlt />
                <span>{listing.location}</span>
              </div>

              <div className="flex items-center gap-2 text-yellow-500">
                <FaStar />
                <span>{listing.rating}</span>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-3xl shadow-card p-8 mb-8">
              
              <h2 className="text-3xl font-bold mb-4">
                About This Experience
              </h2>

              <p className="text-gray-600 leading-relaxed">
                {listing.description}
              </p>
            </div>

            {/* Amenities */}
            <div className="bg-white rounded-3xl shadow-card p-8">
              
              <h2 className="text-3xl font-bold mb-6">
                Amenities
              </h2>

              <div className="flex flex-wrap gap-4">
                {listing.amenities.map(
                  (item, index) => (
                    <Badge key={index}>
                      {item}
                    </Badge>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div>
            
            <div className="bg-white rounded-3xl shadow-card p-8 sticky top-24">
              
              <p className="text-gray-500 mb-2">
                Starting From
              </p>

              <h2 className="text-5xl font-bold text-ocean mb-6">
                KES {listing.price}
              </h2>

              <Link to={`/book/${listing.id}`}>
                <Button className="w-full">
                  Book Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}