import { useState } from "react";
// import { FaCheckCircle, FaStar, FaQuoteLeft } from "react-icons/fa";
// import { FaArrowRight } from "react-icons/fa6";
// import { FiLightningBolt } from "react-icons/fi";
import HeroSection from "../components/shared/HeroSection";
import SearchBar from "../components/shared/SearchBar";
import ListingCard from "../components/shared/ListingCard";
// import { FaUmbrellaBeach } from "react-icons/fa"; 
import { FaCheckCircle, FaStar, FaQuoteLeft, FaArrowRight } from "react-icons/fa";
import { FiZap } from "react-icons/fi";
import { TbBeach } from "react-icons/tb";


import listings from "../data/listings";

export default function HomePage() {
  const [activeReview, setActiveReview] = useState(0);

  const testimonials = [
    {
      quote: "Booking our Diani beach excursion through Pwani was completely effortless. The local guide was incredibly knowledgeable!",
      author: "Sarah Chemutai",
      role: "Adventure Traveler",
      avatar: "S"
    },
    {
      quote: "The resort verification is no joke. What we saw on the screen was exactly the premium luxury experience we received.",
      author: "David Mwangi",
      role: "Family Vacationer",
      avatar: "D"
    }
  ];

  const teamMembers = [
    { name: "Amina Yusuf", role: "Founder & Coastal Expert", initial: "A", bio: "10+ years curating pristine Kenyan marine safaris." },
    { name: "John Kiprop", role: "Head of Guest Experience", initial: "J", bio: "Ensuring your resort check-ins are smooth and verified." },
    { name: "Fatma Omondi", role: "Local Guide Coordinator", initial: "F", bio: "Connecting travelers with authentic local community experts." }
  ];


  return (
    <div className="bg-gray-50/50 min-h-screen overflow-x-hidden">
      
      {/* Hero Section */}
      <HeroSection />

      {/* Floating Search Bar Integration */}
      <section className="-mt-16 relative z-20 px-4">
        <div className="max-w-6xl mx-auto drop-shadow-xl">
          <SearchBar />
        </div>
      </section>

      {/* About Us Section */}
      <section className="max-w-7xl mx-auto px-4 py-24 grid md:grid-cols-2 gap-12 items-center">
        <div className="relative">
          <div className="rounded-[2.5rem] overflow-hidden aspect-video md:aspect-square w-full max-w-md mx-auto shadow-2xl border border-gray-100">
            <img 
              src="https://unsplash.com" 
              alt="Premium Swahili Dining Experience" 
              className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-3xl shadow-card hidden lg:block border border-gray-100 max-w-[200px]">
            <p className="text-3xl font-black text-ocean">100%</p>
            <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mt-1">Locally Verified Outings</p>
          </div>
        </div>
        
        <div className="space-y-6">
          <span className="text-xs font-bold tracking-widest text-ocean bg-ocean/10 px-3 py-1 rounded-full uppercase">
            Our Story
          </span>
          <h2 className="text-4xl font-black text-deep tracking-tight">
            Redefining Travel Across Kenya's Coastline
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Pwani Booking emerged from a simple passion: bridging the gap between global travelers and authentic coastal hosts. We hand-verify every luxury resort, water excursion, and cultural trail to guarantee pristine quality.
          </p>
          <div className="pt-2">
            <button className="bg-deep hover:bg-ocean text-white font-semibold px-6 py-3 rounded-2xl shadow-md transition-colors text-sm flex items-center gap-2">
              <span>Discover Our Mission</span>
              <FaArrowRight className="text-xs" />
            </button>
          </div>
        </div>
      </section>

      {/* Featured Listings Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
          <div>
            <p className="text-ocean font-bold text-xs uppercase tracking-widest mb-2">
              Featured Destinations
            </p>
            <h2 className="text-4xl font-black text-deep tracking-tight">
              Popular Experiences
            </h2>
          </div>
          <span className="text-sm font-medium text-gray-400 bg-white border border-gray-100 px-4 py-2 rounded-xl shadow-sm">
            Handpicked Live Openings
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {listings && listings.slice(0, 3).map((listing) => (
            <div key={listing.id} className="hover:-translate-y-1 transition-transform duration-300">
              <ListingCard listing={listing} />
            </div>
          ))}
        </div>
      </section>

            {/* Why Choose Us Section */}
      <section className="bg-white py-24 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16 space-y-3">
            <span className="text-xs font-bold tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full uppercase">
              Core Guarantees
            </span>
            <h2 className="text-4xl font-black text-deep tracking-tight">
              Why Choose Pwani Booking?
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto text-sm sm:text-base">
              Experience seamless tourism booking across Kenya’s most beautiful coastal destinations.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="bg-gray-50/60 border border-gray-100/50 rounded-3xl p-8 hover:shadow-card transition-all duration-300">
              <div className="w-12 h-12 bg-ocean/10 text-ocean rounded-2xl flex items-center justify-center text-lg mb-6">
                <FaCheckCircle />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Verified Resorts</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Trusted accommodations and experiences personally vetted by our localized regional team.
              </p>
            </div>

            <div className="bg-gray-50/60 border border-gray-100/50 rounded-3xl p-8 hover:shadow-card transition-all duration-300">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-800 rounded-2xl flex items-center justify-center text-lg mb-6">
                {/* FIXED: Changed from FiLightningBolt to FiZap */}
                <FiZap /> 
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Instant Booking</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Secure beach adventures immediately with real-time automated verification confirmations.
              </p>
            </div>

            <div className="bg-gray-50/60 border border-gray-100/50 rounded-3xl p-8 hover:shadow-card transition-all duration-300">
              <div className="w-12 h-12 bg-amber-100 text-amber-800 rounded-2xl flex items-center justify-center text-lg mb-6">
                {/* FIXED: Changed from FaUmbrellaBeach to TbBeach */}
                <TbBeach />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Local Experiences</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Discover magical, hidden coastal sanctuaries guided exclusively by local experts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Slider Section */}
      <section className="max-w-5xl mx-auto px-4 py-24 text-center">
        <div className="text-amber-500 flex justify-center text-2xl mb-4 gap-1">
          <FaStar /><FaStar /><FaStar />
        </div>
        <h2 className="text-3xl font-black text-deep mb-10 tracking-tight">What Our Explorers Say</h2>
        
        <div className="bg-white border rounded-[2rem] p-8 md:p-12 shadow-card max-w-3xl mx-auto relative">
          <FaQuoteLeft className="text-gray-100 text-6xl absolute top-6 left-8 -z-0 pointer-events-none" />
          
          <p className="text-lg md:text-xl italic text-gray-700 leading-relaxed font-medium relative z-10">
            "{testimonials[activeReview].quote}"
          </p>
          
          <div className="mt-8 flex items-center justify-center space-x-3 relative z-10">
            <div className="w-10 h-10 bg-ocean text-white font-bold rounded-full flex items-center justify-center shadow-inner">
              {testimonials[activeReview].avatar}
            </div>
            <div className="text-left">
              <h4 className="font-bold text-gray-900 text-sm">{testimonials[activeReview].author}</h4>
              <p className="text-xs text-gray-400 font-medium">{testimonials[activeReview].role}</p>
            </div>
          </div>

          {/* Slider Navigation Nodes */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveReview(index)}
                className={`h-2 rounded-full transition-all duration-300 ${activeReview === index ? "w-6 bg-ocean" : "w-2 bg-gray-200"}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Staff / Team Section */}
      <section className="bg-gray-900 text-white py-24 rounded-[3rem] max-w-7xl mx-auto mb-12 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16 space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-400">Our Backing Team</p>
            <h2 className="text-4xl font-black tracking-tight">Meet the Curators</h2>
            <p className="text-gray-400 max-w-md mx-auto text-sm">The local professionals making your stay seamless.</p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
            {teamMembers.map((member) => (
              <div key={member.id} className="text-center">
                <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-lg font-bold mb-2">{member.name}</h3>
                <p className="text-sm text-gray-400">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

