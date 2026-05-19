
const EmptyState = (
    { message = "No results found", }
) => {
  return (
    <div>

        <h2 className='bg-white rounded-2xl shadow-card p-12 text-centre'>
            Nothing Found 
        </h2>

        <p className='text-gray-600'>
            {message}
        </p>
    </div>
  );
}

export default EmptyState;