import { Link } from "react-router-dom";

export default function BookingConfirmPage() {
  const booking = JSON.parse(
    localStorage.getItem("confirmedBooking")
  );

  if (!booking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-3xl font-bold">
          No Booking Found
        </h1> 
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen flex items-center justify-center px-4">
      
      <div className="bg-white max-w-2xl w-full rounded-3xl shadow-card p-10 text-center">
        
        <div className="text-6xl mb-6">
          🎉
        </div>

        <h1 className="text-5xl font-bold text-deep mb-4">
          Booking Confirmed!
        </h1>

        <p className="text-gray-600 mb-8">
          Your reservation has been successfully created.
        </p>

        <div className="bg-gray-50 rounded-2xl p-6 text-left space-y-4">
          
          <div className="flex justify-between">
            <span>Reference</span>
            <span className="font-bold">
              {booking.reference}
            </span>
          </div>

          <div className="flex justify-between">
            <span>Experience</span>
            <span>{booking.listing.title}</span>
          </div>

          <div className="flex justify-between">
            <span>Guests</span>
            <span>{booking.guests}</span>
          </div>

          <div className="flex justify-between">
            <span>Total</span>
            <span>KES {booking.listing.price}</span>
          </div>
        </div>

        <Link to="/">
          <button className="mt-10 bg-ocean text-white px-8 py-4 rounded-xl font-semibold">
            Back Home
          </button>
        </Link>
      </div>
    </div>
  );
}