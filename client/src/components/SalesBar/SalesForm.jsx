import { useEffect, useState } from "react";
import FormField from "./FormField";
import TotalAmount from "./TotalAmount";
import BillButton from "./BillButton";
import { useRef } from "react";
import BillPreview from "./BillPreview";
import html2pdf from "html2pdf.js";

// Verify html2pdf is available
// console.log("html2pdf available:", !!html2pdf);

function SalesForm() {
  const [Form, SetForm] = useState({
    weight: "",
    quantity: "",
    price: "",
    date: "",
    customerName: "",
    saleType: "",
    paymentMode: "",
    cashAmount: "",
    upiAmount: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  // Helper function to calculate total amount
  const calculateTotal = () => {
    const quantity = parseFloat(Form.quantity) || 0;
    const price = parseFloat(Form.price) || 0;
    return quantity * price;
  };

  // Function to save bill to backend
  const saveBillToBackend = async (billData) => {
    try {
      const response = await fetch("http://localhost:3000/save-bill", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(billData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      // console.log("✅ Bill saved to backend:", result);
      return result;
    } catch (error) {
      console.error("❌ Error saving bill to backend:", error);
      throw error;
    }
  };

  const handleSaveBill = async () => {
    try {
      setIsLoading(true);

      // Validate required fields
      if (!Form.customerName || !Form.quantity || !Form.price) {
        alert("Please fill in all required fields before saving bill.");
        return;
      }

      // Prepare bill data for backend
      const billData = {
        weight: parseFloat(Form.weight),
        quantity: parseFloat(Form.quantity),
        price: parseFloat(Form.price),
        date: Form.date,
        customerName: Form.customerName,
        saleType: Form.saleType,
        paymentMode: Form.paymentMode,
        cashAmount: parseFloat(Form.cashAmount || 0),
        upiAmount: parseFloat(Form.upiAmount || 0),
        total: calculateTotal(),
      };

      // Save bill to backend
      await saveBillToBackend(billData);

      // Show success message
      alert("✅Bill saved successfully! ");

      // Clear form after successful save
      SetForm({
        weight: "",
        quantity: "",
        price: Form.price, // Keep the price as it's fetched from backend
        date: new Date().toISOString().split("T")[0],
        customerName: "",
        saleType: "",
        paymentMode: "",
        cashAmount: "",
        upiAmount: "",
      });
    } catch (error) {
      console.error("❌ Error saving bill:", error);
      alert("Failed to save bill. Please try again. Error: " + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = async () => {
    try {
      setIsLoading(true);

      // Validate required fields
      if (!Form.customerName || !Form.quantity || !Form.price) {
        alert("Please fill in all required fields before downloading PDF.");
        return;
      }

      // Prepare bill data for backend
      const billData = {
        weight: parseFloat(Form.weight),
        quantity: parseFloat(Form.quantity),
        price: parseFloat(Form.price),
        date: Form.date,
        customerName: Form.customerName,
        saleType: Form.saleType,
        paymentMode: Form.paymentMode,
        cashAmount: parseFloat(Form.cashAmount || 0),
        upiAmount: parseFloat(Form.upiAmount || 0),
        total: calculateTotal(),
      };

      // Save bill to backend first
      await saveBillToBackend(billData);

      // Debug: Log the form values
      // console.log("Form values for PDF:", {
      //   quantity: Form.quantity,
      //   price: Form.price,
      //   quantityType: typeof Form.quantity,
      //   priceType: typeof Form.price,
      //   total: parseFloat(Form.quantity) * parseFloat(Form.price),
      // });

      // Show preview first
      setShowPreview(true);

      // Wait for the preview to render
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const element = document.getElementById("billContent");
      if (!element) {
        console.error("❌ Bill content not found!");
        alert("Bill content not found. Please try again.");
        return;
      }

      // Clone the element to avoid modifying the original
      const clonedElement = element.cloneNode(true);
      clonedElement.style.position = "relative";
      clonedElement.style.left = "0";
      clonedElement.style.top = "0";
      clonedElement.style.visibility = "visible";
      clonedElement.style.display = "block";
      clonedElement.style.backgroundColor = "white";
      clonedElement.style.width = "8.5in";
      clonedElement.style.height = "11in";

      // Temporarily append to body for better rendering
      document.body.appendChild(clonedElement);

      const opt = {
        margin: 0.5,
        filename: `sale-bill-${Date.now().toString().slice(-6)}.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          allowTaint: true,
          backgroundColor: "#ffffff",
          logging: false,
          removeContainer: true,
        },
        jsPDF: {
          unit: "in",
          format: "letter",
          orientation: "portrait",
        },
      };

      // console.log("🔄 Generating PDF...");

      // Try npm package first, fallback to window.html2pdf
      const pdfGenerator = html2pdf || window.html2pdf;
      if (!pdfGenerator) {
        throw new Error("html2pdf library not available");
      }

      await pdfGenerator().set(opt).from(clonedElement).save();
      // console.log("✅ PDF generated successfully!");

      // Clean up
      document.body.removeChild(clonedElement);

      // Show success message
      alert("✅ Bill saved successfully and PDF downloaded!");
    } catch (error) {
      console.error("❌ PDF generation failed:", error);
      alert("PDF download failed. Please try again. Error: " + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const billRef = useRef();
  const [showPreview, setShowPreview] = useState(false);
  const receiptCounterRef = useRef(1); // ✅ fixed
  const receiptNo = `INV-${String(receiptCounterRef.current).padStart(3, "0")}`;
  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    SetForm((prev) => ({ ...prev, date: today }));
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch latest weight from Arduino
        const weightRes = await fetch(
          "http://localhost:3000/api/latest-weight"
        );
        const weightData = await weightRes.json();

        // Fetch price from backend
        const priceRes = await fetch("http://localhost:3000/api/price");
        const priceData = await priceRes.json();

        SetForm((prev) => ({
          ...prev,
          weight: weightData.weight,
          price: priceData.price || 0,
        }));
      } catch (error) {
        console.error("❌ Error fetching data:", error);
      }
    };

    fetchData();

    // Refresh weight every 5 seconds to get latest from Arduino
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  // Auto calcution on weight
  useEffect(() => {
    if (Form.weight) {
      const qty = Math.floor(Form.weight / 1.5);
      SetForm((prev) => ({ ...prev, quantity: qty }));
    }
  }, [Form.weight]);

  useEffect(() => {
    const total = parseFloat(Form.quantity || 0) * parseFloat(Form.price || 0);
    const cash = parseFloat(Form.cashAmount || 0);

    // Only run when "Cash+UPI" selected
    if (Form.paymentMode === "Cash+UPI" && Form.saleType === "Cash") {
      const upi = total - cash;
      if (upi >= 0) {
        SetForm((prev) => ({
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
    Form.saleType,
  ]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    SetForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="bg-white rounded-lg p-6 mb-6 card">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Sale Form</h2>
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
          />

          <FormField
            label="Customer Name"
            type="text"
            name="customerName"
            required
            min={0}
            step={1}
            value={Form.customerName}
            onChange={handleChange}
            placeholder="Enter Customer name"
          />
          <FormField
            label="Sale Mode"
            name="saleType"
            type="select"
            value={Form.saleType}
            onChange={handleChange}
            options={["Credit", "Cash"]}
          />
          {Form.saleType === "Cash" && (
            <FormField
              label="Payment Mode"
              name="paymentMode"
              type="select"
              value={Form.paymentMode}
              onChange={handleChange}
              options={["Cash", "Cash+UPI"]}
            />
          )}

          {Form.paymentMode === "Cash+UPI" && Form.saleType === "Cash" && (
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
          onDownload={handleDownload}
          onPreview={() => setShowPreview(true)}
          onSaveBill={handleSaveBill}
          isLoading={isLoading}
          billRef={billRef}
        />
      </form>
      <div
        style={{
          position: "absolute",
          left: "-9999px",
          top: 0,
          visibility: "hidden",
          width: "8.5in",
          height: "11in",
        }}
      >
        <div
          id="billContent"
          style={{
            backgroundColor: "white",
            padding: "20px",
            width: "100%",
            height: "100%",
            color: "black",
            fontFamily: "Arial, sans-serif",
          }}
        >
          {/* Simple PDF-friendly bill content */}
          <div style={{ textAlign: "center", marginBottom: "20px" }}>
            <h2
              style={{
                fontSize: "24px",
                fontWeight: "bold",
                margin: "0",
                color: "black",
              }}
            >
              Sale Receipt
            </h2>
            <p style={{ color: "#666", margin: "5px 0" }}>Date: {Form.date}</p>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "20px",
            }}
          >
            <div>
              <p style={{ color: "#666", fontSize: "14px", margin: "0" }}>
                Customer:
              </p>
              <p style={{ fontWeight: "bold", margin: "0", color: "black" }}>
                {Form.customerName || "Unknown Customer"} (
                {Form.saleType || "Cash"} Sale)
              </p>
            </div>
            <div style={{ textAlign: "right" }}>
              <p style={{ color: "#666", fontSize: "14px", margin: "0" }}>
                Receipt #:
              </p>
              <p style={{ fontWeight: "bold", margin: "0", color: "black" }}>
                {receiptNo}
              </p>
            </div>
          </div>

          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              marginBottom: "20px",
            }}
          >
            <thead style={{ backgroundColor: "#f9f9f9" }}>
              <tr>
                <th
                  style={{
                    padding: "10px",
                    textAlign: "left",
                    borderBottom: "1px solid #ddd",
                    color: "black",
                  }}
                >
                  Item
                </th>
                <th
                  style={{
                    padding: "10px",
                    textAlign: "right",
                    borderBottom: "1px solid #ddd",
                    color: "black",
                  }}
                >
                  Quantity
                </th>
                <th
                  style={{
                    padding: "10px",
                    textAlign: "right",
                    borderBottom: "1px solid #ddd",
                    color: "black",
                  }}
                >
                  Weight
                </th>
                <th
                  style={{
                    padding: "10px",
                    textAlign: "right",
                    borderBottom: "1px solid #ddd",
                    color: "black",
                  }}
                >
                  Price/kg
                </th>
                <th
                  style={{
                    padding: "10px",
                    textAlign: "right",
                    borderBottom: "1px solid #ddd",
                    color: "black",
                  }}
                >
                  Amount
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td
                  style={{
                    padding: "10px",
                    borderBottom: "1px solid #ddd",
                    color: "black",
                  }}
                >
                  Raw Material
                </td>
                <td
                  style={{
                    padding: "10px",
                    textAlign: "right",
                    borderBottom: "1px solid #ddd",
                    color: "black",
                  }}
                >
                  {Form.quantity}
                </td>
                <td
                  style={{
                    padding: "10px",
                    textAlign: "right",
                    borderBottom: "1px solid #ddd",
                    color: "black",
                  }}
                >
                  {Form.weight} kg
                </td>
                <td
                  style={{
                    padding: "10px",
                    textAlign: "right",
                    borderBottom: "1px solid #ddd",
                    color: "black",
                  }}
                >
                  ₹{Form.price}
                </td>
                <td
                  style={{
                    padding: "10px",
                    textAlign: "right",
                    borderBottom: "1px solid #ddd",
                    color: "black",
                  }}
                >
                  ₹{calculateTotal()}
                </td>
              </tr>
            </tbody>
          </table>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "10px",
            }}
          >
            <span style={{ fontWeight: "bold", color: "black" }}>
              Total Amount:
            </span>
            <span style={{ fontWeight: "bold", color: "black" }}>
              ₹{calculateTotal()}
            </span>
          </div>

          <div
            style={{
              borderTop: "1px solid #ddd",
              paddingTop: "15px",
              marginTop: "15px",
            }}
          >
            <p
              style={{
                fontWeight: "bold",
                marginBottom: "10px",
                color: "black",
              }}
            >
              Payment Details:
            </p>
            <div style={{ fontSize: "14px", color: "black" }}>
              Payment Mode: {Form.paymentMode}
            </div>

            {Form.paymentMode === "Cash+UPI" && (
              <>
                <div style={{ fontSize: "14px", color: "black" }}>
                  Cash: ₹{parseFloat(Form.cashAmount || 0)}
                </div>
                <div style={{ fontSize: "14px", color: "black" }}>
                  UPI: ₹{parseFloat(Form.upiAmount || 0)}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
      {showPreview && (
        <BillPreview
          ref={billRef}
          date={Form.date}
          customer={Form.customerName}
          receiptNo={receiptNo}
          itemName="Raw Material"
          quantity={Form.quantity}
          weight={Form.weight}
          pricePerKg={Form.price}
          totalAmount={Form.quantity * Form.price}
          paymentMode={Form.paymentMode}
          cashAmount={Form.cashAmount}
          upiAmount={Form.upiAmount}
          saleType={Form.saleType}
          onClose={() => setShowPreview(false)}
        />
      )}
    </div>
  );
}

export default SalesForm;
