function TotalAmount({form}) {
  const {quantity , price} = form
  const total =  parseFloat(quantity || 0) * parseFloat(price || 0)
  return (
    <div className="bg-gray-50 p-4 rounded-md mt-5">
      <div className="flex justify-between items-center">
        <span className="font-medium">Total Amount: </span>
        <span className="text-xl font-bold">₹ {total.toFixed(2)} </span>
      </div>
    </div>
  );
}

export default TotalAmount;
