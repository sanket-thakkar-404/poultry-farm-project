import { useEffect } from "react";
import InfoCard from "../SalesBar/InfoCard";
import { useState } from "react";

function PurchaseStockInformation() {
  const [stockData, setStockData] = useState({
    stock: 0,
    Purchase: 0,
    weight: 0,
    cashPurchase: 0,
    creditPurchase: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const stockRes = await fetch("http://localhost:3000/api/stock");
        console.log("📡 Stock response status:", stockRes.status);

        if (!stockRes.ok) {
          throw new Error(`Stock API failed: ${stockRes.status}`);
        }

        const stockData = await stockRes.json();
        console.log("📊 Stock data received:", stockData);

        //? all api call from here
        const [
          PurchaseRes,
          weightRes,
          cashPurchaseRes,
          creditPurchaseRes,
        ] = await Promise.all([
          fetch("http://localhost:3000/api/purchase"),
          fetch("http://localhost:3000/api/purchase-weight"),
          fetch("http://localhost:3000/api/today-cash-purchase"),
          fetch("http://localhost:3000/api/today-credit-purchase"),
        ]);

        console.log("📡 All API responses received"); // for test purpose

        const PurchaseData = await PurchaseRes.json();
        const weightData = await weightRes.json();
        const cashPurchaseData = await cashPurchaseRes.json();
        const creditPurchaseData = await creditPurchaseRes.json();

        console.log(`your data of weight is ${JSON.stringify(weightData)}`);

        setStockData({
          stock: stockData.stock || 0,
          Purchase: PurchaseData.Purchase || 0,
          weight: weightData.weights || 0,
          cashPurchase: cashPurchaseData.cashPurchase || 0,
          creditPurchase: creditPurchaseData.creditPurchase || 0,
        });

        console.log("📦 weightData actual:", weightData);
      } catch (err) {
        console.error("❌ StockInformation: Error fetching data:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();

    // Refresh data every 30 seconds
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="bg-white rounded-lg p-6 mb-6 card">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">
            Raw Material Purchase
          </h2>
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
          <h2 className="text-2xl font-bold text-gray-800">
            Raw Material Sales
          </h2>
        </div>
        <div className="mt-4 p-4 bg-red-100 text-red-700 rounded">
          <strong>Error:</strong> {error}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg p-6 mb-6 card">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">
          Raw Material Purchase
        </h2>
      </div>
      <div className="mt-4 flex flex-wrap gap-4">
        <InfoCard
          title="Total Stock"
          value={`${parseFloat(stockData.stock).toFixed(2)} kg`}
          color="indigo"
        />
        <InfoCard
          title="Total Purchase"
          value={`₹ ${stockData.Purchase}`}
          color="yellow"
        />
        <InfoCard
          title="Total Weight Purchased"
          value={`${stockData.weight}kg`}
          color="blue"
        />
        <InfoCard
          title="Total Cash Purchased"
          value={`₹ ${stockData.cashPurchase}`}
          color="green"
        />
        <InfoCard
          title="Total Credit Purchased"
          value={`₹ ${stockData.creditPurchase}`}
          color="red"
        />
      </div>
    </div>
  );
}

export default PurchaseStockInformation;
