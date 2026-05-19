
const StepContact = ({ 
    form,
    updateForm, 
}) => {
  return (
    <div className="space-y-5">

        <input 
        type="text"
        placeholder="Full Name"
        value={form.name}
        onChange={(e) => 
            updateForm("name", e.target.value)
        }
        className="w-full border rounded-xl p-4"
         />

            <input
        type="email"
        placeholder="Email Address"
        value={form.email}
        onChange={(e) =>
          updateForm("email", e.target.value)
        }
        className="w-full border rounded-xl p-4"
      />

      <input
        type="tel"
        placeholder="Phone Number"
        value={form.phone}
        onChange={(e) =>
          updateForm("phone", e.target.value)
        }
        className="w-full border rounded-xl p-4"
      />
      
    </div>
  )
}

export default StepContact;