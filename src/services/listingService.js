import api from "./api";

// Fake API transform
const transformProductToListing = (product) => {
  return {
    id: product.id,
    title: product.title,
    location: "Diani Beach",
    category: product.category,
    price: product.price * 100,
    rating: product.rating,
    image: product.thumbnail,

    description: product.description,

    amenities: [
      "Free WiFi",
      "Swimming Pool",
      "Breakfast Included",
      "Ocean View",
    ],
  };
};

// Get all listings
export const getAllListings = async () => {
  const response = await api.get("/listings");

  return response.data;
};

// Get single listing
export const getListingById = async (id) => {
  const response = await api.get(
    `/listings/${id}`
  );

  return response.data
  
};