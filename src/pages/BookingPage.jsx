import React, { useEffect } from 'react'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import listings  from '../data/listings'

import Button from '../components/ui/Button'

import BookingProgress from '../components/booking/BookingProgress.jsx'
import StepDates from '../components/booking/StepDates'
import StepGuests from '../components/booking/StepGuests'
import StepContact from '../components/booking/StepContact'
import StepConfirm from '../components/booking/StepConfirm'
import { createBooking } from '../services/boookingService.js'


const STEPS = [
  "Dates",
  "Guests",
  "Contact",
  "Confirm",
]

const BookingPage = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const listing = listings.find(
    (item) => item.id === Number(id)
  );

  const [step, setStep] = useState(0);

  const [form, setForm] = useState({
    checkIn: "",
    checkOut: "",
    guests: 1,
    name: "",
    email: "",
    phone: "",
  });

  //restore saved booking
  useEffect(() => {
    const saved = localStorage.getItem("booking");
    if (saved) {
      setForm(JSON.parse(saved));
    }
  }, []);

  //persist booking
  useEffect(() => {
    localStorage.setItem(
      "booking",
      JSON.stringify(form)
    );
  }, [form]);

  const updateForm = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const next = () => {
    if(step < STEPS.length - 1) {
      setStep((prev) => prev + 1);
    }
  };

  const back = () => {
    if(step > 0) {
      setStep((prev) => prev - 1);
    }
  };

  const handleSubmit = async () => {
  try {
    const booking = {
      ...form,
      listing,
    };
  
    const response = await createBooking(booking);

    const confirmedBooking = response.booking;

    localStorage.setItem(
      "confirmedBooking",
      JSON.stringify(
        confirmedBooking
      )
    );

    localStorage.removeItem("booking");

    navigate("/booking/confirm");
  } catch (err) {
    alert(
      "Booking failed. Please try again."
    );
  }
};


  //listing not found
  if (!listing) {
    return (
      <div className="min-h-screen flex items-centre justify-centre">
        <h1 className="text-3xl font-bold">
          Listing Not Found
        </h1>
      </div>
    );
  }


  return ( 
      <div className="bg-gray-50 min-h-screen py-16">
      
      <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-card p-8">
        
        <h1 className="text-4xl font-bold text-deep mb-4">
          Book {listing.title}
        </h1>

        <p className="text-gray-500 mb-10">
          Complete your reservation in a few steps.
        </p>

        {/* Progress */}
        <BookingProgress currentStep={step} />

        {/* Step Title */}
        <h2 className="text-2xl font-bold mb-8">
          Step {step + 1}: {STEPS[step]}
        </h2>

        {/* Dynamic Step */}
        {step === 0 && (
          <StepDates
            form={form}
            updateForm={updateForm}
          />
        )}

        {step === 1 && (
          <StepGuests
            form={form}
            updateForm={updateForm}
          />
        )}

        {step === 2 && (
          <StepContact
            form={form}
            updateForm={updateForm}
          />
        )}

        {step === 3 && (
          <StepConfirm
            form={form}
            listing={listing}
          />
        )}

        {/* Buttons */}
        <div className="flex gap-4 mt-10">
          
          {step > 0 && (
            <button
              onClick={back}
              className="flex-1 border border-gray-300 py-4 rounded-xl"
            >
              Back
            </button>
          )}

          <Button
            className="flex-1"
            onClick={
              step === STEPS.length - 1
                ? handleSubmit
                : next
            }
          >
            {step === STEPS.length - 1
              ? "Confirm Booking"
              : "Next"}
          </Button>
        </div>
      </div>
    </div>
  )
}

export default BookingPage;