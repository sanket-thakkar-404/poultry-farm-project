import { useEffect, useState } from "react";
import InfoCard from "../SalesBar/InfoCard";

function Inventory() {
  const [inventoryData, setInventoryData] = useState([]);
  const [stockData, setStockData] = useState({
    stock: 0,
    Purchases: 0,
    sales: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ya information card fetch kar rahe ha
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(null);
        setError(null);

        const stockRes = await fetch("http://localhost:3000/api/stock");
        console.log("📡 Stock response status:", stockRes.status);

        if (!stockRes.ok) {
          throw new Error(`Stock API failed: ${stockRes.status}`);
        }

        const stockData = await stockRes.json();
        console.log("📊 Stock data received:", stockData);

        // all api call from here
        const [purchasesRes, salesRes] = await Promise.all([
          fetch("http://localhost:3000/api/purchase"),
          fetch("http://localhost:3000/api/sales"),
        ]);

        console.log("📡 All API responses received");

        const purchaseData = await purchasesRes.json();
        const salesData = await salesRes.json();

        setStockData({
          stock: stockData.stock || 0,
          Purchases: purchaseData.Purchase || 0,
          sales: salesData.sales || 0,
        });
        console.log("all data received successfully");
      } catch (err) {
        console.error("❌ StockInformation: Error fetching data:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
    // it will wait and trying to fetch every 30 sec
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  // ya table wale data fetch kar rahe ha
  useEffect(() => {
    const fetchData = async () => {
      try {
        const purchaseRes = await fetch("http://localhost:3000/purchases");
        const purchases = await purchaseRes.json();

        const salesRes = await fetch("http://localhost:3000/sales");
        const sales = await salesRes.json();

        // 👇🏻 ya wale purchase ko identify kar ga
        const purchaseWithType =
          Array.isArray(purchases) && purchases.length > 0
            ? purchases.map((p) => ({ ...p, type: "purchase" }))
            : [];

        // 👇🏻 ya wale sale ko identify kar ga
        const salesWithType =
          Array.isArray(sales) && sales.length > 0
            ? sales.map((s) => ({ ...s, type: "Sale" }))
            : [];

        // ab dono ko merge karga ki dono ki data same table ma aya

        const combined = [...purchaseWithType, ...salesWithType].sort(
          (a, b) => new Date(b.date) - new Date(a.date)
        );
        setInventoryData(combined);
        console.log(combined);
      } catch (err) {
        console.error("❌ Error fetching inventory:", err);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="bg-white rounded-lg p-6 mb-6 card">
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-bold text-gray-800">Inventory</h2>
        </div>
        <div className="mt-4 flex flex-wrap gap-4">
          <div className="rounded-lg p-4 flex-1 bg-gray-100 animate-pulse">
            <div className="h-4 bg-gray-200 rounded mb-2"></div>
            <div className="h-8 bg-gray-200 rounded"></div>
          </div>
          <div className="rounded-lg p-4 flex-1 bg-gray-100 animate-pulse">
            <div className="h-4 bg-gray-200 rounded mb-2"></div>
            <div className="h-8 bg-gray-200 rounded"></div>
          </div>
          <div className="rounded-lg p-4 flex-1 bg-gray-100 animate-pulse">
            <div className="h-4 bg-gray-200 rounded mb-2"></div>
            <div className="h-8 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg p-6 mb-6 card">
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-bold text-gray-800">Inventory</h2>
        </div>
        <div className="mt-4 p-4 bg-red-100 text-red-700 rounded">
          <strong>Error:</strong> {error}
        </div>
      </div>
    );
  }

  return (
    <main className="container mx-auto py-6 px-4 mt-3">
      <div className="bg-white rounded-lg p-6 mb-6 card">
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-bold text-gray-800">Inventory</h2>
        </div>
        <div className="mt-4 flex flex-wrap gap-4">
          <InfoCard
            title="Total Stock"
            value={`${stockData.stock} kg`}
            color="indigo"
          />
          <InfoCard
            title="Total sale"
            value={`₹ ${stockData.Purchases}`}
            color="green"
          />
          <InfoCard
            title="Total Purchase"
            value={`₹ ${stockData.sales}`}
            color="red"
          />
        </div>
      </div>

      <div className="bg-white rounded-lg p-6 mb-6 card">
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-10">
            Transactions
          </h2>
        </div>
        {inventoryData.length > 0 ? (
          <table className="min-w-full bg-white text-black overflow-hidden table-fixed">
            <thead>
              <tr className="bg-[#8B4513] text-white">
                <th className="py-3 px-6 text-left">S.No</th>
                <th className="py-3 px-6 text-left">Date</th>
                <th className="py-3 px-6 text-left">Type</th>
                <th className="py-3 px-6 text-left">Name</th>
                <th className="py-3 px-6 text-left">Weight</th>
                <th className="py-3 px-6 text-left">Quantity</th>
                <th className="py-3 px-6 text-left">Price </th>
                <th className="py-3 px-6 text-left">Total</th>
              </tr>
            </thead>
            <tbody>
              {inventoryData.map((item, i) => (
                <tr
                  className={` ${i % 2 === 0 ? "bg-white" : "bg-gray-300"}`}
                  key={i}
                >
                  <td className="py-3 px-6  text-left font-semibold">
                    {i + 1}
                  </td>
                  <td className="py-3 px-6 ">
                    {new Date(item.date).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-6 ">{item.type}</td>
                  <td className="py-3 px-6  font-medium">
                    {item.supplierName || item.customerName || "-"}
                  </td>
                  <td className="py-3 px-6 ">
                    {item.weight} {item.weight ? "kg" : ""}
                  </td>
                  <td className="py-3 px-6 ">{item.quantity || "-"}</td>
                  <td className="py-3 px-6 ">₹{item.price || "-"}</td>
                  <td className="py-3 px-6  font-semibold">
                    ₹
                    {item.quantity && item.price
                      ? (item.quantity * item.price).toFixed(2)
                      : item.weight && item.price
                      ? (item.weight * item.price).toFixed(2)
                      : "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No inventory data available</p>
        )}
      </div>
    </main>
  );
}

export default Inventory;
