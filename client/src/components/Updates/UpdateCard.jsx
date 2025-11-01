import { useState } from "react";

function UpdateCard({ title, initialValue, currencySymbol = "₹", unit = "" }) {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(initialValue);

  const handleSave = () => {
    setIsEditing(false);
    // Backend update ya parent callback yahan kar sakte hain agar chahiye
  };

  return (
    <div className="dashboard-card bg-white rounded-lg shadow-sm p-4 sm:p-6">
      <div className="flex items-center justify-between">
        <div className="card-header text-base sm:text-lg font-semibold">{title}</div>
        <div className="flex items-center space-x-4">
          {isEditing ? (
            <>
              <input
                type="number"
                step="0.01"
                className="border border-gray-300 rounded px-2 py-1 text-base sm:text-lg w-32"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                autoFocus
              />
              <button
                className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 transition-colors"
                onClick={handleSave}
              >
                Save
              </button>
            </>
          ) : (
            <>
              <span className="metric-value text-base sm:text-lg">
                {currencySymbol}
                {value} {unit}
              </span>
              <button
                className="edit-btn bg-blue-800 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 transition-colors"
                onClick={() => setIsEditing(true)}
              >
                Edit
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default UpdateCard;