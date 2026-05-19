import React from 'react'

const StepConfirm = ({ 
    form,
    listing, 
}) => {
  return (
    <div className="bg-gray-50 rounded-2xl p-6 space-y-4">
      
      <h2 className="text-2xl font-bold mb-6">
        Booking Summary
      </h2>

      <div className="flex justify-between">
        <span>Experience</span>
        <span>{listing.title}</span>
      </div>

      <div className="flex justify-between">
        <span>Check In</span>
        <span>{form.checkIn}</span>
      </div>

      <div className="flex justify-between">
        <span>Check Out</span>
        <span>{form.checkOut}</span>
      </div>

      <div className="flex justify-between">
        <span>Guests</span>
        <span>{form.guests}</span>
      </div>

      <div className="flex justify-between">
        <span>Name</span>
        <span>{form.name}</span>
      </div>

      <div className="flex justify-between">
        <span>Phone</span>
        <span>{form.phone}</span>
      </div>

      <div className="border-t pt-4 flex justify-between text-xl font-bold">
        <span>Total</span>
        <span>KES {listing.price}</span>
      </div>
    </div>
  )
}

export default StepConfirm;