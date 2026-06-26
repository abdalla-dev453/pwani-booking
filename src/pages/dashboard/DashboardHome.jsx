import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";

export default function DashboardHome() {
  const { user } = useAuth();
  
  // Active UI tab switch state for the lower feed panel
  const [activeTab, setActiveTab] = useState("upcoming");

  // Dynamic Array States (Replace with server API fetch data later)
  const [trips, setTrips] = useState([
    { id: "t1", title: "Maasai Mara Premium Safari", date: "July 12, 2026", cost: "$450", status: "upcoming" },
    { id: "t2", title: "Diani Beach Snorkeling Tour", date: "August 04, 2026", cost: "$120", status: "pending" },
    { id: "t3", title: "Karura Forest Biking Trail", date: "June 15, 2026", cost: "$45", status: "completed" },
    { id: "t4", title: "Mount Kenya Climbing Expedition", date: "September 20, 2026", cost: "$600", status: "pending" },
  ]);

  const [savedListings, setSavedListings] = useState([
    { id: "s1", title: "Amboseli Elephant Luxury Camp", pricePerNight: "$210/night", rating: "4.9" },
    { id: "s2", title: "Watamu Marine Park Scuba Diving", pricePerNight: "$85/person", rating: "4.7" },
  ]);

  // Derived variables for quick summary counter stats
  const upcomingTrips = trips.filter(t => t.status === "upcoming");
  const pendingTrips = trips.filter(t => t.status === "pending");
  const completedTrips = trips.filter(t => t.status === "completed");

  return (
    <div className="max-w-6xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-deep mb-2">
          Welcome back, {user?.name || "Explorer"}
        </h1>
        <p className="text-gray-500 text-sm sm:text-base">
          Track your reservations, requests, and saved destinations.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 items-start">
        {/* Main Feed Content Column */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Core Metric Grid Counter row */}
          <div className="grid grid-cols-4 gap-3 sm:gap-4">
            <div className="bg-white p-4 rounded-2xl border border-gray-100 text-center shadow-sm">
              <span className="block text-xl sm:text-2xl font-bold text-emerald-700">{upcomingTrips.length}</span>
              <span className="text-[10px] sm:text-xs text-gray-400 font-semibold uppercase tracking-tight">Incoming</span>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-gray-100 text-center shadow-sm">
              <span className="block text-xl sm:text-2xl font-bold text-amber-600">{pendingTrips.length}</span>
              <span className="text-[10px] sm:text-xs text-gray-400 font-semibold uppercase tracking-tight">Pending</span>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-gray-100 text-center shadow-sm">
              <span className="block text-xl sm:text-2xl font-bold text-blue-700">{savedListings.length}</span>
              <span className="text-[10px] sm:text-xs text-gray-400 font-semibold uppercase tracking-tight">Saved</span>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-gray-100 text-center shadow-sm">
              <span className="block text-xl sm:text-2xl font-bold text-gray-500">{completedTrips.length}</span>
              <span className="text-[10px] sm:text-xs text-gray-400 font-semibold uppercase tracking-tight">Completed</span>
            </div>
          </div>

          {/* Interactive Navigation Tabs */}
          <div className="bg-white rounded-3xl shadow-card border border-gray-100 overflow-hidden">
            <div className="flex border-b border-gray-100 bg-gray-50/50 p-2 gap-1 overflow-x-auto">
              <button 
                onClick={() => setActiveTab("upcoming")}
                className={`flex-1 min-w-[90px] py-2 px-3 text-xs sm:text-sm font-medium rounded-xl transition-all ${activeTab === "upcoming" ? "bg-white text-emerald-800 shadow-sm" : "text-gray-500 hover:text-gray-800"}`}
              >
                Incoming ({upcomingTrips.length})
              </button>
              <button 
                onClick={() => setActiveTab("pending")}
                className={`flex-1 min-w-[90px] py-2 px-3 text-xs sm:text-sm font-medium rounded-xl transition-all ${activeTab === "pending" ? "bg-white text-amber-700 shadow-sm" : "text-gray-500 hover:text-gray-800"}`}
              >
                Pending ({pendingTrips.length})
              </button>
              <button 
                onClick={() => setActiveTab("saved")}
                className={`flex-1 min-w-[90px] py-2 px-3 text-xs sm:text-sm font-medium rounded-xl transition-all ${activeTab === "saved" ? "bg-white text-blue-800 shadow-sm" : "text-gray-500 hover:text-gray-800"}`}
              >
                Saved ({savedListings.length})
              </button>
              <button 
                onClick={() => setActiveTab("completed")}
                className={`flex-1 min-w-[90px] py-2 px-3 text-xs sm:text-sm font-medium rounded-xl transition-all ${activeTab === "completed" ? "bg-white text-gray-800 shadow-sm" : "text-gray-500 hover:text-gray-800"}`}
              >
                Past Trips
              </button>
            </div>

            {/* Dynamic Content Panel Display Lists */}
            <div className="p-6">
              {activeTab === "upcoming" && (
                <div className="space-y-4">
                  {upcomingTrips.length === 0 ? <p className="text-gray-400 text-sm text-center py-4">No confirmed upcoming trips.</p> : 
                    upcomingTrips.map(trip => (
                      <div key={trip.id} className="flex justify-between items-center bg-emerald-50/30 border border-emerald-100 p-4 rounded-2xl">
                        <div>
                          <h4 className="font-bold text-gray-800 text-base">{trip.title}</h4>
                          <p className="text-xs text-gray-500 mt-0.5">Departs: {trip.date}</p>
                        </div>
                        <span className="text-sm font-bold text-emerald-800">{trip.cost}</span>
                      </div>
                    ))
                  }
                </div>
              )}

              {activeTab === "pending" && (
                <div className="space-y-4">
                  {pendingTrips.length === 0 ? <p className="text-gray-400 text-sm text-center py-4">No pending trip inquiries found.</p> : 
                    pendingTrips.map(trip => (
                      <div key={trip.id} className="flex justify-between items-center bg-amber-50/30 border border-amber-100 p-4 rounded-2xl">
                        <div>
                          <h4 className="font-bold text-gray-800 text-base">{trip.title}</h4>
                          <p className="text-xs text-gray-500 mt-0.5">Requested on: {trip.date}</p>
                        </div>
                        <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-100 text-amber-800">Awaiting Approval</span>
                      </div>
                    ))
                  }
                </div>
              )}

              {activeTab === "saved" && (
                <div className="grid sm:grid-cols-2 gap-4">
                  {savedListings.length === 0 ? <p className="text-gray-400 text-sm text-center col-span-2 py-4">Your bookmarks list is empty.</p> : 
                    savedListings.map(listing => (
                      <div key={listing.id} className="bg-white border rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow relative">
                        <span className="absolute top-4 right-4 text-xs font-medium text-amber-600 bg-amber-50 px-2 py-0.5 rounded">★ {listing.rating}</span>
                        <h4 className="font-bold text-gray-800 text-sm pr-12">{listing.title}</h4>
                        <p className="text-xs text-gray-500 mt-2 font-medium">{listing.pricePerNight}</p>
                        <button className="text-xs text-blue-700 font-semibold mt-3 hover:underline block">View Property Details &rarr;</button>
                      </div>
                    ))
                  }
                </div>
              )}

              {activeTab === "completed" && (
                <div className="space-y-3">
                  {completedTrips.length === 0 ? <p className="text-gray-400 text-sm text-center py-4">No completed history available.</p> : 
                    completedTrips.map(trip => (
                      <div key={trip.id} className="flex justify-between items-center bg-gray-50 border p-4 rounded-xl grayscale opacity-75">
                        <div>
                          <h4 className="font-semibold text-gray-700 text-sm">{trip.title}</h4>
                          <p className="text-xs text-gray-400">Archived: {trip.date}</p>
                        </div>
                        <button className="text-xs font-semibold text-emerald-800 hover:underline">Download Invoice</button>
                      </div>
                    ))
                  }
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar Panel: Action Suite */}
        <div className="bg-gray-50 rounded-3xl p-6 space-y-4 border border-gray-100/50">
          <h3 className="font-bold text-gray-900 text-lg mb-2">
            Quick Actions
          </h3>
          
          <button className="w-full bg-emerald-800 text-white font-medium py-3 px-4 rounded-xl hover:bg-emerald-900 shadow-sm transition-all text-sm">
            Book New Experience
          </button>
          
          <button className="w-full bg-white border border-gray-200 font-medium py-3 px-4 rounded-xl hover:bg-gray-50 transition-all text-sm text-gray-700">
            Download Ticket PDFs
          </button>

          <button className="w-full bg-white border border-gray-200 font-medium py-3 px-4 rounded-xl hover:bg-gray-50 transition-all text-sm text-gray-700">
            Download Invoice PDFs
          </button>

          <button className="w-full bg-white border border-gray-200 font-medium py-3 px-4 rounded-xl hover:bg-gray-50 transition-all text-sm text-gray-700">
            Bookmarks
          </button>
        </div>
      </div>
    </div>
  )
}
          
