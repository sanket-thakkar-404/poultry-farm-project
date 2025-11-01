import { FaTimes } from "react-icons/fa";
import React, { forwardRef } from "react";

const BillPreview = forwardRef(function BillPreview(
  {
    onClose,
    date,
    customer,
    Supplier,
    receiptNo,
    itemName,
    quantity,
    weight,
    pricePerKg,
    Price,
    totalAmount,
    paymentMode,
    cashAmount,
    upiAmount,
    saleType,
    PurchaseType,
  },
  ref
) {
  return (
    <div className="bg-white rounded-lg p-6 mb-6 card" ref={ref}>
      <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center justify-between">
        <span>Bill Preview</span>
        <button
          onClick={onClose}
          className="text-red-600 font-semibold px-3 py-2 hover:text-red-800 text-base"
        >
          <FaTimes className="inline-block mr-1" /> Close
        </button>
      </h2>

      <div className="border rounded-md p-6">
        <div className="text-center mb-6">
          <h3 className="text-xl font-bold">Receipt</h3>
          <p className="text-gray-500">Date: {date}</p>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <p className="text-gray-500 text-sm">
              {Supplier ? "Supplier:" : "Customer:"}
            </p>
            <p className="font-medium">
              {Supplier
                ? `${Supplier} (${PurchaseType} Purchase)`
                : customer
                ? `${customer} (${saleType} Sale)`
                : PurchaseType === "Cash" || saleType === "Cash"
                ? "Cash Sale"
                : "Unknown Customer"}
            </p>
          </div>
          <div className="text-right">
            <p className="text-gray-500 text-sm">Receipt #:</p>
            <p className="font-medium">{receiptNo}</p>
          </div>
        </div>

        <table className="w-full mb-6">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="py-2 px-4 text-left">Item</th>
              <th className="py-2 px-4 text-right">Quantity</th>
              <th className="py-2 px-4 text-right">Weight</th>
              <th className="py-2 px-4 text-right">Price/kg</th>
              <th className="py-2 px-4 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            <tr>
              <td className="py-3 px-4">{itemName}</td>
              <td className="py-3 px-4 text-right">{quantity}</td>
              <td className="py-3 px-4 text-right">{weight} kg</td>
              <td className="py-3 px-4 text-right">₹{pricePerKg || Price} </td>
              <td className="py-3 px-4 text-right">
                ₹{totalAmount.toFixed(2)}
              </td>
            </tr>
          </tbody>
        </table>

        <div className="flex justify-between mb-2">
          <span className="font-medium">Total Amount:</span>
          <span className="font-bold">₹{totalAmount.toFixed(2)}</span>
        </div>

        <div className="border-t pt-4 mt-4">
          <p className="font-medium mb-2">Payment Details:</p>
          <div className="text-sm">Payment Mode: {paymentMode}</div>

          {paymentMode === "Cash+UPI" && (
            <>
              <div className="text-sm">
                Cash: ₹{parseFloat(cashAmount || 0).toFixed(2)}
              </div>
              <div className="text-sm">
                UPI: ₹{parseFloat(upiAmount || 0).toFixed(2)}
              </div>
            </>
          )}
        </div>

        <div className="text-center mt-8 text-sm text-gray-500">
          <p>Thank you for your business!</p>
        </div>
      </div>
    </div>
  );
});

export default BillPreview;
