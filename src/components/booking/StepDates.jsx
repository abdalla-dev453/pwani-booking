
const StepDates = ({
    form,
    updateForm,
}) => {
  return (
    <div className='space-y-5'>

        <div>
            <label className='block mb-2 font-medium'>
                Check In
            </label>

            <input 
            type="date"
            value={form.checkIn}
            onChange={(e) => 
                updateForm("checkIn", e.target.value)
            }
            className='w-full border rounded-xl p-4'
             />
        </div>

        <div>
            <label className='block mb-2 font-medium'>
                Check Out
            </label>
        </div>

        <input 
        type="date"
        value={form.checkOut}
        onChange={(e) => 
            updateForm("checkOut", e.target.value)
        }
        className='w-full border rounded-xl p-4'
         />
    </div>
  );
}

export default StepDates;