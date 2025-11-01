import { useState, useEffect } from "react";
import InfoCard from "./InfoCard";

function StockInformation() {
  const [stockData, setStockData] = useState({
    stock: 0,
    sales: 0,
    weight: 0,
    cashSales: 0,
    creditSales: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null); 
        // console.log("🔄 StockInformation: Starting to fetch data...");

        // Test one API first
        // console.log("📡 Testing stock API...");
        const stockRes = await fetch("http://localhost:3000/api/stock");
        console.log("📡 Stock response status:", stockRes.status);

        if (!stockRes.ok) {
          throw new Error(`Stock API failed: ${stockRes.status}`);
        }

        const stockData = await stockRes.json();
        console.log("📊 Stock data received:", stockData);

        // Now test all APIs
        console.log("📡 Testing all APIs...");
        const [
          salesRes,
          weightRes,
          cashSalesRes,
          creditSalesRes,
        ] = await Promise.all([
          fetch("http://localhost:3000/api/sales"),
          fetch("http://localhost:3000/api/weights"),
          fetch("http://localhost:3000/api/today-cash-sales"),
          fetch("http://localhost:3000/api/today-credit-sales"),
        ]);

        console.log("📡 All API responses received");

        const salesData = await salesRes.json();
        const weightData = await weightRes.json();
        const cashSalesData = await cashSalesRes.json();
        const creditSalesData = await creditSalesRes.json();

        // console.log("📊 All parsed data:", {
        //   stock: stockData.stock,
        //   sales: salesData.sales,
        //   weight: weightData.weights,
        //   cashSales: cashSalesData.cashSales,
        //   creditSales: creditSalesData.creditSales,
        // });

        setStockData({
          stock: stockData.stock || 0,
          sales: salesData.sales || 0,
          weight: weightData.weights || 0,
          cashSales: cashSalesData.cashSales || 0,
          creditSales: creditSalesData.creditSales || 0,
        });
        // console.log("📦 weightData actual:", weightData);
        // console.log("✅ StockInformation: Data set successfully");
      } catch (error) {
        console.error("❌ StockInformation: Error fetching data:", error);
        setError(error.message);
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
          <h2 className="text-2xl font-bold text-gray-800">Raw Material sales</h2>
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
          <h2 className="text-2xl font-bold text-gray-800">Raw Material Sales</h2>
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
        <h2 className="text-2xl font-bold text-gray-800">Raw Material Sales</h2>
      </div>
      <div className="mt-4 flex flex-wrap gap-4">
        <InfoCard
          title="Total Stock"
          value={`${parseFloat(stockData.stock).toFixed(2)} kg`}
          color="indigo"
        />
        <InfoCard
          title="Total Sales"
          value={`₹${stockData.sales.toFixed(2)}`}
          color="yellow"
        />
        <InfoCard
          title="Total Weight Sold"
          value={`${stockData.weight} kg`}
          color="blue"
        />
        <InfoCard
          title="Today's Credit Sales"
          value={`₹${stockData.creditSales.toFixed(2)}`}
          color="red"
        />
        <InfoCard
          title="Today's Cash Sales"
          value={`₹${stockData.cashSales.toFixed(2)}`}
          color="green"
        />
      </div>
    </div>
  );
}

export default StockInformation;
