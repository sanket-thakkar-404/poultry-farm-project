import FormField from "../SalesBar/FormField";
import { useState, useEffect } from "react";
import TotalAmount from "../SalesBar/TotalAmount";
import BillButton from "../SalesBar/BillButton";
import BillPreview from "../SalesBar/BillPreview";
import { useRef } from "react";

function PurchaseForm() {
  const [Form, setForm] = useState({
    weight: "",
    quantity: "",
    price: "",
    date: "",
    supplierName: "",
    PurchaseType: "",
    paymentMode: "",
    cashAmount: "",
    upiAmount: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const billRef = useRef(); // ==> ref ka liya ha ki kiska reference lana ga
  const [isLoading, setIsLoading] = useState(false);
  const [showPreview, setShowPreview] = useState(false); // issa kya hoga ki woh bill jo ha dekhna ga toh uska liya ha

  // fetching the weight from here
  // useEffect(()=>{
  //   const fetchData = async ()=>{
  //     try {
  //       // fetching weight from weight machine
  //       const weightRes = await fetch(
  //         "http://localhost:3000/api/latest-weight"
  //       );
  //       const weightData = await weightRes.json();

  //       setForm((prev) => ({
  //         ...prev,
  //         weight: weightData.weight,
  //       }));
  //     }catch (err) {
  //       console.error("❌ Error fetching data:", err);
  //     }
  //   };
  //   fetchData()

  //   const interval = setInterval(fetchData, 5000);
  //   return () => clearInterval(interval);
  // } ,[])

  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    setForm((prev) => ({ ...prev, date: today }));
  }, []);

  useEffect(() => {
    const total = parseFloat(Form.quantity || 0) * parseFloat(Form.price || 0);
    const cash = parseFloat(Form.cashAmount || 0);

    // Only run when "Cash+UPI" selected
    if (Form.paymentMode === "Cash+UPI" && Form.PurchaseType === "Cash") {
      const upi = total - cash;
      if (upi >= 0) {
        setForm((prev) => ({
          ...prev,
          upiAmount: upi.toFixed(2),
        }));
      }
    }
  }, [
    Form.cashAmount,
    Form.quantity,
    Form.price,
    Form.paymentMode,
    Form.PurchaseType,
  ]);

  // issa kya hoga har bar jab jab bill bana ga usko ek naya inv bana ga
  const receiptCounterRef = useRef(1);
  const receiptNo = `INV-${String(receiptCounterRef.current).padStart(3, "0")}`; //isko mere asa bana ha ki jitna bar bill bana usna bar change hota rahe

  // to calculate Total after submit the form and save the form total amount
  const calculateTotal = () => {
    const quantity = parseFloat(Form.quantity) || 0;
    const price = parseFloat(Form.price) || 0;
    return quantity * price;
  };
  //! connecting backend to frontend
  const savePurchaseToBackend = async (purchaseData) => {
    try {
      const res = await fetch("http://localhost:3000/save-Purchase", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(purchaseData),
      });
      if (!res.ok) {
        // agar ya form submit nhi hua toh asa error ana chaiya
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      const result = await res.json();
      console.log("✅ Bill saved to backend:", result); // issa pata chala ga ki bill saved hogya ha
      return result;
    } catch (err) {
      console.error("❌ Error saving bill to backend:", err);
      throw err;
    }
  };

  // ya handle kara ga ki form ka submit button dabana ka baad kya hoga
  // or check bhi kara ga ki form ki value show ho rahe ha ki nhi
  const handleSavePurchase = async () => {
    try {
      setIsLoading(true);

      //? compuslory to submit
      // vaildate required field
      // mtb ki ya compulsory ha filed karna tabhi hoga
      if (
        !Form.supplierName ||
        !Form.price ||
        !Form.quantity ||
        !Form.weight
      ) {
        alert("Please fill in all required fields before saving bill.");
        return;
      }

      // Prepare bill data for backend
      const PurchaseData = {
        weight: parseFloat(Form.weight),
        quantity: parseFloat(Form.quantity),
        price: parseFloat(Form.price),
        date: Form.date,
        supplierName: Form.supplierName,
        PurchaseType: Form.PurchaseType,
        paymentMode: Form.paymentMode,
        cashAmount: parseFloat(Form.cashAmount || 0),
        upiAmount: parseFloat(Form.upiAmount || 0),
        total: calculateTotal(),
      };

      // agar sab sahi hua toh ya hoga
      const save = await savePurchaseToBackend(PurchaseData);
      console.log(save);

      alert(" ✅ Purchase Bill saved successfully!");

      // issa kya hoga jo bill ha wapass sab ki value zero/blank ho jaya gi
      setForm({
        weight: "",
        quantity: "",
        price: Form.price, // Keep the price as it's fetched from backend
        date: new Date().toISOString().split("T")[0],
        supplierName: "",
        PurchaseType: "",
        paymentMode: "",
        cashAmount: "",
        upiAmount: "",
      });

      // console.log("bill successfully clear"); // this is for test purpose
    } catch (err) {
      console.error("❌ Error saving bill:", err);
      alert("Failed to save bill. Please try again. Error: " + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg p-6 mb-6 card">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Purchase Form</h2>
      <form action="">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            label="Weight (kg)"
            type="number"
            name="weight"
            value={Form.weight}
            required
            onChange={handleChange}
          />
          <FormField
            label="Quantity (pieces)"
            type="number"
            name="quantity"
            required
            min={0}
            step={1}
            value={Form.quantity}
            onChange={handleChange}
          />
          <FormField
            label="Price Today (₹/kg"
            type="number"
            name="price"
            required
            min={0}
            step={1}
            value={Form.price}
            onChange={handleChange}
          />
          <FormField
            label="Date"
            type="date"
            name="date"
            readOnly
            value={Form.date}
            onChange={handleChange}
          />

          <FormField
            label="Supplier Name"
            type="text"
            name="supplierName"
            required
            min={0}
            step={1}
            value={Form.supplierName}
            placeholder="Enter Supplier name"
            onChange={handleChange}
          />
          <FormField
            label="Purchase Mode"
            name="PurchaseType"
            type="select"
            value={Form.PurchaseType}
            onChange={handleChange}
            options={["Credit", "Cash"]}
          />
          {Form.PurchaseType === "Cash" && (
            <FormField
              label="Payment Mode"
              name="paymentMode"
              type="select"
              value={Form.paymentMode}
              onChange={handleChange}
              options={["Cash", "Cash+UPI"]}
            />
          )}

          {Form.paymentMode === "Cash+UPI" && Form.PurchaseType === "Cash" && (
            <>
              <FormField
                label="Cash Amount (₹)"
                type="number"
                name="cashAmount"
                value={Form.cashAmount}
                onChange={handleChange}
              />
              <FormField
                label="UPI Amount (₹)"
                type="number"
                name="upiAmount"
                value={Form.upiAmount}
                onChange={handleChange}
              />
            </>
          )}
        </div>
        <TotalAmount form={Form} />
        <BillButton
          onSaveBill={handleSavePurchase}
          onPreview={() => setShowPreview(true)}
          isLoading={isLoading}
          billRef={billRef}
        />
      </form>
      {showPreview && (
        <BillPreview
          ref={billRef}
          date={Form.date}
          Supplier={Form.supplierName}
          receiptNo={receiptNo}
          itemName="Raw Material Purchase"
          quantity={Form.quantity}
          weight={Form.weight}
          Price={Form.price}
          totalAmount={Form.quantity * Form.price}
          paymentMode={Form.paymentMode}
          cashAmount={Form.cashAmount}
          upiAmount={Form.upiAmount}
          PurchaseType={Form.PurchaseType}
          onClose={() => setShowPreview(false)}
        />
      )}
    </div>
  );
}

export default PurchaseForm;
