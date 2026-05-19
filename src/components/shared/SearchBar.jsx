import { FaSearch } from 'react-icons/fa';

const SearchBar = () => {
  return (
    <div className='bg-whie rounded2xl shadow-card p-3 flex flexcol md:flex-row gap-4'>

        <input 
        type="text"
        placeholder='Search destination...'
        className='flex-1 border rounded-xl px-4 py-3 outline-none'
         />

         <select 
         name="select"
         className='border rounded-xl px-4 py-3 outline-none'
          >
            <option>All Categories</option>
            <option>Resorts</option>
            <option>Safari</option>
            <option>Boat Trips</option>
          </select>

          <button
           className="bg-ocean text-white px-4 py-3 rounded-xl flex items-center gap-2 justify-center"
          >
            <FaSearch />
            Search
          </button>
    </div>
  );
}

export default SearchBar;