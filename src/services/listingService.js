import api from "./api";

// Get all listings with explicit debug error reporting
export const getAllListings = async () => {
  try {
    const response = await api.get("/listings");
    return response.data;
  } catch (error) {
    console.error("Axios intercept failure details inside listingService:");
    if (error.response) {
      // FIX: Changed single quotes to backticks below
      console.error(`Status Code: ${error.response.status}`, error.response.data);
    } else if (error.request) {
      // FIX: Changed single quotes to backticks below
      console.error(`No response received. Is your backend server running on the correct port?`, error.request);
    } else {
      console.error("Request generation error:", error.message);
    }
    throw error;
  }
};

// Get single listing
export const getListingById = async (id) => {
  try {
    // FIX: Ensure this API string uses backticks too if you dynamically inject id
    const response = await api.get(`/listings/${id}`);
    return response.data;
  } catch (error) {
    // FIX: Changed single quotes to backticks below
    console.error(`Failed to fetch listing with ID ${id}:`, error);
    throw error;
  }
};
