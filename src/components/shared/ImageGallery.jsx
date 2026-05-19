
const ImageGallery = ({ image }) => {
  return (
    <div className='rounded-3xl overfllow-hidden shadow-card'>

        <img 
        src={image}
         alt="Listing" 
         className='w-full h-[500px] object-cover'
         />
    </div>
  )
}

export default ImageGallery;