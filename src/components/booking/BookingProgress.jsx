const STEPS = [
  "Dates",
  "Guests",
  "Contact",
  "Confirm",
];

export default function BookingProgress({ currentStep }) {
  return (
    <div className="flex gap-3 mb-10">
      {STEPS.map((step, index) => (
        <div
          key={step}
          className={`flex-1 h-2 rounded-full transition ${
            index <= currentStep
              ? "bg-ocean"
              : "bg-gray-200"
          }`}
        />
      ))}
    </div>
  );
}