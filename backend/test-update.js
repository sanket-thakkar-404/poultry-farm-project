const gSheets = require('./gsheet');

async function testUpdate() {
  try {
    console.log("🧪 Testing credit and cash sales update...");

    // Test credit sales update
    console.log("💳 Testing credit sales update...");
    await gSheets.updateCreditSales(1000);
    console.log("✅ Credit sales updated to 1000");

    // Test cash sales update  
    console.log("💵 Testing cash sales update...");
    await gSheets.updateCashSales(2000);
    console.log("✅ Cash sales updated to 2000");

    // Verify the updates
    console.log("🔍 Verifying updates...");
    const creditSales = await gSheets.getTodayCreditSales();
    const cashSales = await gSheets.getTodayCashSales();

    console.log("💰 Credit sales after update:", creditSales);
    console.log("💰 Cash sales after update:", cashSales);

  } catch (error) {
    console.error("❌ Error:", error.message);
  }
}

testUpdate(); 