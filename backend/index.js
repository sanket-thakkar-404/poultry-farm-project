const express = require('express');
const app = express();
const path = require('path')
const bodyParser = require("body-parser");
const gSheets = require('./gsheet')
const dotenv = require('dotenv')
const cors = require("cors");
const connectDB = require('./db/db');
const PORT = process.env.PORT || 3000
const purchaseRoutes = require('./routes/purchaseRoutes')
const salesRoutes = require('./routes/salesRoutes')
dotenv.config();
connectDB();


let latestWeight = null;
app.use(cors());
app.use(bodyParser.json());
app.set("view engine", "ejs");
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));


app.get("/", async (req, res) => {
  try {
    const price = await gSheets.getPrice(); // 👈 fetch from sheet
    res.render("index", {
      weight: latestWeight,
      price: parseFloat(price || 0),
    });
  } catch (err) {
    console.error("❌ Error loading price:", err.message);
    res.status(500).send("Error loading price");
  }
});

app.post('/api/weight', (req, res) => {
  const { weight } = req.body;
  latestWeight = weight; // save weight in memory
  console.log("📦 Weight received from Arduino:", weight);
  res.status(200).json({ message: "Received" });
})

app.get('/api/latest-weight', (req, res) => {
  res.status(200).json({ weight: latestWeight || 0 });
})
// yahe sales ka data save hoga  through mongodb 
console.log("🔗 [Server] salesRoutes connected at /save-bill");
app.use("/" , salesRoutes )

// ya ha sale ka liya 
app.post('/save-bill', async (req, res) => {
  try {
    const billData = req.body;

    // 1. Save bill to Google Sheet
    await gSheets.saveBillToSheet(billData);

    // 2. Calculate how much stock to subtract (quantity × 1.5)
    const quantity = parseFloat(billData.quantity);
    const stockToMinus = quantity * 1.5;

    // 3. Get current stock from sheet
    const currentStock = parseFloat(await gSheets.getStock());

    // 4. Calculate new stock
    const newStock = currentStock - stockToMinus;

    // 5. Update stock in sheet
    await gSheets.updateStock(newStock);

    // 6. Update total sales
    const currentSales = parseFloat(await gSheets.getSales());
    const newSales = currentSales + parseFloat(billData.total || 0);
    await gSheets.updateSales(newSales);

    // 7. Update total sales
    const currentWeight = parseFloat(await gSheets.getWeight());

    // add this bill's weight
    const billWeight = parseFloat(billData.weight); // must be number, not '10 kg'
    const newWeight = currentWeight + billWeight;

    // update it
    await gSheets.updateWeight(newWeight);

    // 8. Update credit sales if payment mode is Credit
    console.log("🔍 BillData received:", billData);
    console.log("🔍 Payment Mode:", billData.paymentMode);

    if (billData.saleType === 'Credit') {
      const currentCreditSales = parseFloat(await gSheets.getTodayCreditSales());
      const newCreditSales = currentCreditSales + parseFloat(billData.total || 0);
      console.log("📈 New credit sales to update:", newCreditSales);
      await gSheets.updateCreditSales(newCreditSales);
      console.log("💳 Credit sales updated successfully:", newCreditSales);
    } else {
      console.log("❌ Payment mode is not Credit:", billData.saleType);
    }

    // 8. Update cash sales if payment mode is Cash
    if (billData.saleType === 'Cash') {
      const currentCashSales = parseFloat(await gSheets.getTodayCashSales());
      const newCashSales = currentCashSales + parseFloat(billData.total || 0);
      console.log("📈 New cash sales to update:", newCashSales);
      await gSheets.updateCashSales(newCashSales);
      console.log("💵 Cash sales updated successfully:", newCashSales);
    } else {
      console.log("❌ Payment mode is not Cash:", billData.saleType);
    }

    res.status(200).json({ message: '✅ Bill saved and stock updated' });
  } catch (err) {
    console.error("❌ Error saving bill:", err.message);
    res.status(500).json({ message: '❌ Failed to save bill or update stock' });
  }
});

// yahe purchase ka form save hota ha through google sheet ma
console.log("🔗 [Server] purchaseRoutes connected at /save-purchase");
app.use('/' , purchaseRoutes)

// yahe purchase ka form save hota ha through google sheet ma 
app.post("/save-Purchase", async (req, res) => {
  try {
    // ya laga pura form ka data
    const PurchaseData = req.body;

    // 1. Save Purchase Bill to Google Sheet
    await gSheets.savePurchaseToSheet(PurchaseData);

    // 2. Calculate how much stock to addition (quantity × 1.5)
    const quantity = parseFloat(PurchaseData.quantity);
    const stockToAdd = quantity;

    // 3. Get current stock from sheet
    const currentStock = parseFloat(await gSheets.getStock());

    // 4. Calculate new stock
    const newStock = currentStock + stockToAdd;

    // 5. Update stock in sheet
    await gSheets.updateStock(newStock);

    // 6. Update total Purchase
    const currentPurchase = parseFloat(await gSheets.getPurchase());
    const newPurchase = currentPurchase + parseFloat(PurchaseData.total || 0);
    await gSheets.updatePurchase(newPurchase);

    // 7. Update total purchase weight
    const currentWeight = parseFloat(await gSheets.getPurchaseWeight());
    // add this bill's weight
    const billWeight = parseFloat(PurchaseData.weight); // must be number, not '10 kg'
    const newWeight = currentWeight + billWeight;

    // update it
    await gSheets.updatePurchaseWeight(newWeight);

    // 8. Update cash Purchase if payment mode is Cash 
    if (PurchaseData.PurchaseType === 'Cash') {
      const currentCashPurchase = parseFloat(await gSheets.getTodayCashPurchase());
      const newCashPurchase = currentCashPurchase + parseFloat(PurchaseData.total || 0);
      console.log("📈 New cash sales to update:", newCashPurchase);
      await gSheets.updateCashPurchase(newCashPurchase);
      console.log("💵 Cash sales updated successfully:", newCashPurchase);
    } else {
      console.log("❌ Payment mode is not Cash:", PurchaseData.PurchaseType);
    }

    if (PurchaseData.PurchaseType === 'Credit') {
      const currentCreditPurchase = parseFloat(await gSheets.getTodayCreditPurchase());
      const newCreditPurchase = currentCreditPurchase + parseFloat(PurchaseData.total || 0);
      console.log("📈 New credit sales to update:", newCreditPurchase);
      await gSheets.updateCreditPurchase(newCreditPurchase);
      console.log("💳 Credit sales updated successfully:", newCreditPurchase);
    } else {
      console.log("❌ Payment mode is not Credit:", PurchaseData.PurchaseType);
    }

  }catch (err) {
    console.error("❌ Error Purchasing bill:", err.message);
    res.status(500).json({ message: '❌ Failed to Purchase bill or update stock' });
  }

})

// ya purchase ka value ha 
app.get("/api/purchase", async (req, res) => {
  try {
    const Purchase = await gSheets.getPurchase();
    res.status(200).json({ Purchase: parseFloat(Purchase || 0) });
  } catch (err) {
    console.error("❌ Error fetching purchase:", err.message);
    res.status(500).json({ message: "Failed to fetch purchase" });
  }
});
// ya sale/purchase ka stock ha
app.get("/api/stock", async (req, res) => {
  try {
    const data = await gSheets.getStock(); // ye function tu gsheet.js me banayega
    const stock = parseFloat(data);
    // console.log("📊 Stock fetched from sheet (raw):", data);
    // console.log("📉 Parsed stock (number):", stock);
    res.status(200).json({ stock });
  } catch (err) {
    console.error("❌ Error fetching stock:", err.message);
    res.status(500).json({ message: "Failed to fetch stock" });
  }
});
// ya sale ka weight laga 
app.get("/api/weights", async (req, res) => {
  try {
    const data = await gSheets.getWeight(); // B4 ya full column?
    const weights = parseFloat(data);
    res.status(200).json(weights);
  } catch (err) {
    console.error("❌ Error fetching weight:", err.message);
    res.status(500).json({ message: "Failed to fetch weight" });
  }
});

// ya purchase ka weight laga 
app.get("/api/purchase-weight", async (req, res) => {
  try {
    const data = await gSheets.getPurchaseWeight(); // B3 ya full column?
    const weights = parseFloat(data);
    res.status(200).json( {weights} );
  } catch (err) {
    console.error("❌ Error fetching weight:", err.message);
    res.status(500).json({ message: "Failed to fetch weight" });
  }
});

// ya sales ka data laga 
app.get("/api/sales", async (req, res) => {
  try {
    const sales = await gSheets.getSales();
    res.status(200).json({ sales: parseFloat(sales || 0) });
  } catch (err) {
    console.error("❌ Error fetching sales:", err.message);
    res.status(500).json({ message: "Failed to fetch sales" });
  }
});
// ya purchase ka data laga 
app.get("/api/purchase", async (req, res) => {
  try {
    const Purchase = await gSheets.getPurchase();
    res.status(200).json({ Purchase: parseFloat(Purchase || 0) });
  } catch (err) {
    console.error("❌ Error fetching purchase:", err.message);
    res.status(500).json({ message: "Failed to fetch purchase" });
  }
});
// ya cash sale ka route ha 
app.get("/api/today-cash-sales", async (req, res) => {
  try {
    const cashSales = await gSheets.getTodayCashSales();
    res.status(200).json({ cashSales: parseFloat(cashSales || 0) });
  } catch (err) {
    console.error("❌ Error fetching today's cash sales:", err.message);
    res.status(500).json({ message: "Failed to fetch today's cash sales" });
  }
});
// ya cash purchase ka route ha
app.get("/api/today-cash-purchase", async (req, res) => {
  try {
    const cashPurchase = await gSheets.getTodayCashPurchase();
    res.status(200).json({ cashPurchase: parseFloat(cashPurchase || 0) });
  } catch (err) {
    console.error("❌ Error fetching today's cash Purchase:", err.message);
    res.status(500).json({ message: "Failed to fetch today's cash Purchase" });
  }
});

// ya sale ka credit route ha 
app.get("/api/today-credit-sales", async (req, res) => {
  try {
    const creditSales = await gSheets.getTodayCreditSales();
    res.status(200).json({ creditSales: parseFloat(creditSales || 0) });
  } catch (err) {
    console.error("❌ Error fetching today's credit sales:", err.message);
    res.status(500).json({ message: "Failed to fetch today's credit sales" });
  }
});
// ya purchase credit routes ha 
app.get("/api/today-credit-purchase", async (req, res) => {
  try {
    const creditPurchase = await gSheets.getTodayCreditPurchase();
    res.status(200).json({ creditPurchase: parseFloat(creditPurchase || 0) });
  } catch (err) {
    console.error("❌ Error fetching today's credit sales:", err.message);
    res.status(500).json({ message: "Failed to fetch today's credit sales" });
  }
});

// ya sale ka price ha jo phele he fixed kar diya gya ha 
app.get("/api/price", async (req, res) => {
  try {
    const price = await gSheets.getPrice();
    res.status(200).json({ price: parseFloat(price || 0) });
  } catch (err) {
    console.error("❌ Error fetching price:", err.message);
    res.status(500).json({ message: "Failed to fetch price" });
  }
});



app.listen(PORT, (req, res) => {
  console.log(`your server is running in ${PORT}`)
})