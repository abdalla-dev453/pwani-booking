import { section } from 'framer-motion/client';
import Button  from '../ui/Button';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
     <section
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')",
      }}
    >
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 text-center text-white px-4 max-w-4xl">
        
        <h1 className="text-5xl  md:text-7xl font-bold leading-tight mb-6">
          Discover Coastal Kenya
        </h1>

        <p className='text-lg md:text-1xl text-gray-400 mb-2'>
            Enjoy the love, kindeness, and the tradition of the people of  Kwale.
        </p>

        <p className="text-lg md:text-2xl text-gray-200 mb-8">
          Resorts, safaris, snorkeling, and unforgettable beach adventures.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/listings">
          <Button className='bg-blue-500'>
            Explore Listings
          </Button>
          </Link>
         
         <Link to="/dashboard">
          <Button className="bg-blue-500 text-deep">
            Book Adventure
          </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default HeroSection;