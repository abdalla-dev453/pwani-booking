
const FilterPanel = ( {
     filters, setFilters, 
}) => {

    const updateFilter = (field, value) => {
        setFilters((prev) => ({
            ...prev, 
            [field]: value,
        }));
    };

  return (
    <div className="bg-white rounded-2xl shadow-card p-6 mb-10">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

            {/** search */}
            <input 
            type="text"
            placeholder="Search listings..."
            value={filters.search}
            onChange={(e) => 
                updateFilter("search", e.target.value)
            }
            className="border rounded-xl px-4 py-3 outline-none"
             />

             {/** category */}
               <select
          value={filters.category}
          onChange={(e) =>
            updateFilter("category", e.target.value)
          }
          className="border rounded-xl px-4 py-3 outline-none"
        >
          <option value="">All Categories</option>
          <option value="Resort">Resort</option>
          <option value="Boat Trip">Boat Trip</option>
          <option value="Safari">Safari</option>
          <option value="Eco Tour">Eco Tour</option>
        </select>

        {/** Min Price */}
        <input 
        type="text"
        placeholder="Min Price"
        value={filters.minPrice}
        onChange={(e) => 
            updateFilter("minPrice", e.target.value)
        }
        className="border rounded-xl px-4 py-3 outline-none"
         />

         {/** Max Price */}
         <input 
         type="text"
         placeholder="Max Price"
         value={filters.maxPrice}
         onChange={(e) => 
            updateFilter("maxPrice", e.target.value)
         }
         className="border rounded-xl px-4 py-3 outline-none"
          />

        </div>
    </div>
  )
}

export default FilterPanel;