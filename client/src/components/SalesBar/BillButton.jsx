import { FaEye, FaFileDownload, FaSave, FaSpinner } from "react-icons/fa";

function BillButton({ onPreview, onDownload, onSaveBill, isLoading }) {
  return (
    <div className="flex flex-wrap gap-3 justify-end mt-5">
      <button
        type="button"
        onClick={onSaveBill}
        disabled={isLoading}
        className={`px-6 py-3 rounded-md font-medium flex items-center ${
          isLoading
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-[#8B4513] hover:bg-green-700"
        } text-white`}
      >
        {isLoading ? (
          <FaSpinner className="mr-2 animate-spin" />
        ) : (
          <FaSave className="mr-2" />
        )}
        <span>{isLoading ? "Saving..." : "Save Bill"}</span>
      </button>

      <button
        type="button"
        onClick={onPreview}
        disabled={isLoading}
        className={`px-6 py-3 rounded-md font-medium flex items-center ${
          isLoading
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-[#f59e0b] hover:bg-gray-700"
        } text-white`}
      >
        <FaEye className="mr-2" /> <span>Preview Bill</span>
      </button>

      <button
        type="button"
        onClick={onDownload}
        disabled={isLoading}
        className={`px-6 py-3 rounded-md font-medium flex items-center ${
          isLoading
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-indigo-600 hover:bg-gray-700"
        } text-white`}
      >
        {isLoading ? (
          <FaSpinner className="mr-2 animate-spin" />
        ) : (
          <FaFileDownload className="mr-2" />
        )}
        <span>{isLoading ? "Processing..." : "Download Bill"}</span>
      </button>
    </div>
  );
}

export default BillButton;
