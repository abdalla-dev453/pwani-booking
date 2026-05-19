
const StepGuests = ({
    form,
    updateForm,
}) => {
  return (
    <div>

        <label className="block mb-2 font-medium">
            Number of Guests
        </label>

        <input 
        type="number"
        min="1"
        value={form.guests}
        onChange={(e) => 
            updateForm("guests", e.target.value)
        }
        className="w-full border rounded-xl p-4"
         />
    </div>
  );
}

export default StepGuests;