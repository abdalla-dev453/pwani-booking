import { FaStar, FaMapMarkerAlt } from 'react-icons/fa';
import Button  from '../ui/Button';
import { Link } from 'react-router-dom';

const ListingCard = ({ listing }) => {
  return (
    
    <Link to={`/listings/${listing.id}`}>

    <div className='bg-white rounded-2xl overflow-hidden shadow-card hover:-translate-y-2 transition duration-300'>

        <img 
        src={listing.image}
         alt={listing.title}
         className='h-64 w-full object-cover'
         />

         <div className='p-5'>
             
            <div className='flex items-centre justify-between mb-3'>
                <span className='bg-sand text-deep text-sm px-3 py-1 rounded-full'>
                    {listing.category}
                </span>

                <div className='flex items-centre gap-1 text-yellow-700'>
                   <FaStar />
                   <span className='font-medium'>
                    {listing.rating}
                   </span>
                </div>
            </div>

            <h3 className='text-2xl font-bold text-deep mb'>
                {listing.title}
            </h3>

            <div className='flex items-centre gap-2 text-gray-800'> 
                <FaMapMarkerAlt className='text-ocean mr-1' />
                <span className='text-gray-700'>
                    {listing.location}
                </span>
            </div>

            <div className='flex items-centre justify-between'>
                <div>
                    <p className='text-sm text-gray-800'>
                        Starting From
                    </p>
                </div>
            </div>

            <h4 className='text-xl font-bold text-ocean'>
                KES {listing.price}
            </h4>

            <Button>
                View 
            </Button>
         </div>
    </div>
    </Link>
  )
}

export default ListingCard;