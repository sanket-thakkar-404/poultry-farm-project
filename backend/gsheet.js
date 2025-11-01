const { google } = require('googleapis');
const credentials = require('./credentials.json'); // service account credentials
const SHEET_ID = '1dw9WpXda8NK9YPmkjvsAC2Z1FWimXSleRVI2ajNDKjc'; // from sheet URL

const auth = new google.auth.GoogleAuth({
  credentials,
  scopes: ['https://www.googleapis.com/auth/spreadsheets'],
});

async function getLastReceiptNumber() {
  const client = await auth.getClient();
  const sheets = google.sheets({ version: 'v4', auth: client });

  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: SHEET_ID,
    range: 'Sheet1!B4', // yahan last ID store kar lena
  });
  // console.log(res)

  const lastId = res.data.values?.[0]?.[0] || 'INV-000';
  return lastId;
}
function generateNextReceiptId(lastId) {
  const number = parseInt(lastId.split('-')[1]) + 1;
  return `INV-${number.toString().padStart(3, '0')}`;
}

async function updateLastReceiptNumber(newId) {
  const client = await auth.getClient();
  const sheets = google.sheets({ version: 'v4', auth: client });

  await sheets.spreadsheets.values.update({
    spreadsheetId: SHEET_ID,
    range: 'Sheet1!B4',
    valueInputOption: 'USER_ENTERED',
    requestBody: {
      values: [[newId]],
    },
  });
}

// yahe save hoga sale ka data
async function saveBillToSheet(data) {
  try {
    const client = await auth.getClient();
    const sheets = google.sheets({ version: 'v4', auth: client });

    const {
      date,
      weight,
      customerName,
      quantity,
      price,
      saleType,
      paymentMode,
      cashAmount,
      upiAmount,
      total
    } = data;

    const lastId = await module.exports.getLastReceiptNumber(); // e.g., 'INV-004'
    // console.log('lastId:', lastId);
    const newReceiptId = generateNextReceiptId(lastId); // e.g., 'INV-005'
    // console.log('newReceiptId:', newReceiptId);
    await updateLastReceiptNumber(newReceiptId);
    // console.log('updateLastReceiptNumber done');

    const response = await sheets.spreadsheets.values.append({
      spreadsheetId: SHEET_ID,
      range: 'Sheet1!B4',
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [[
          newReceiptId, date, customerName,
          weight, quantity, price, total, saleType,
          paymentMode, cashAmount, upiAmount,
        ]],
      },
    });
    // console.log('append response:', response.data);
    return response.data;
  } catch (error) {
    console.error("❌ Google Sheet Error:", error.message);
    throw error;
  }
}
// yahe over ho rahe ha

// yahe sa start ho rahe ha purchase ka 
async function getLastPurchaseNumber() {
  const client = await auth.getClient();
  const sheets = google.sheets({ version: 'v4', auth: client });

  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: SHEET_ID,
    range: 'Sheet2!B4', // yahan last ID store kar lena
  });
  // console.log(res)

  const lastId = res.data.values?.[0]?.[0] || 'INV-000';
  return lastId;
}
function generateNextPurchaseId(lastId) {
  const number = parseInt(lastId.split('-')[1]) + 1;
  return `INV-${number.toString().padStart(3, '0')}`;
}

async function updateLastPurchaseNumber(newId) {
  const client = await auth.getClient();
  const sheets = google.sheets({ version: 'v4', auth: client });

  await sheets.spreadsheets.values.update({
    spreadsheetId: SHEET_ID,
    range: 'Sheet2!B4',
    valueInputOption: 'USER_ENTERED',
    requestBody: {
      values: [[newId]],
    },
  });
}
// yahe save hoga purchase ka data
async function savePurchaseToSheet(data) {
  try {
    const client = await auth.getClient();
    const sheets = google.sheets({ version: 'v4', auth: client });

    const {
      date,
      weight,
      quantity,
      price,
      supplierName,
      PurchaseType,
      paymentMode,
      cashAmount,
      upiAmount,
      total,
    } = data;

    const lastId = await module.exports.getLastPurchaseNumber(); // e.g., 'INV-004'
    // console.log('lastId:', lastId);
    const newReceiptId = generateNextPurchaseId(lastId); // e.g., 'INV-005'
    // console.log('newReceiptId:', newReceiptId);
    await updateLastPurchaseNumber(newReceiptId);
    // console.log('updateLastReceiptNumber done')

    const response = await sheets.spreadsheets.values.append({
      spreadsheetId: SHEET_ID,
      range: 'Sheet2!B4',
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [[
          newReceiptId, date, supplierName,
          weight, quantity, price, total, PurchaseType,
          paymentMode, cashAmount, upiAmount
        ]],
      },
    });
    // console.log('append response:', response.data);
    return response.data;
  } catch (err) {
    console.error("❌ Google Sheet Error:", err.message);
    throw err;
  }
};

//sale/purchase stock get from here 
async function getStock() {
  const client = await auth.getClient();
  const sheets = google.sheets({ version: 'v4', auth: client });

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: SHEET_ID,
    range: 'Total_stock!B1',
  });
  // console.log("🔁 Raw sheet response:", response.data);
  // console.log("📦 Total_stock!B1 value:", response.data.values?.[0]?.[0]);

  return response.data.values[0][0]; // return raw stock value
}
async function updateStock(newStock) {
  const client = await auth.getClient();
  const sheets = google.sheets({ version: "v4", auth: client });

  await sheets.spreadsheets.values.update({
    spreadsheetId: SHEET_ID,
    range: "Total_stock!B1", // cell containing total stock
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [[newStock]],
    },
  });
}

//  sale value from this  get from here 
async function getSales() {
  const client = await auth.getClient();
  const sheets = google.sheets({ version: 'v4', auth: client });

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: SHEET_ID,
    range: 'Total_stock!B2', // yahan tera Total Sale hoga
  });

  return response.data.values?.[0]?.[0] || 0;
}

async function updateSales(newSales) {
  const client = await auth.getClient();
  const sheets = google.sheets({ version: 'v4', auth: client });

  await sheets.spreadsheets.values.update({
    spreadsheetId: SHEET_ID,
    range: 'Total_stock!B2', // update yahi karega
    valueInputOption: 'USER_ENTERED',
    requestBody: {
      values: [[newSales]],
    },
  });
}

async function getPurchase() {
  const client = await auth.getClient();
  const sheets = google.sheets({ version: 'v4', auth: client });

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: SHEET_ID,
    range: 'Total_Purchase!B2', // yahan tera Total Sale hoga
  });

  return response.data.values?.[0]?.[0] || 0;
}

async function updatePurchase(newPurchase) {
  const client = await auth.getClient();
  const sheets = google.sheets({ version: 'v4', auth: client });

  await sheets.spreadsheets.values.update({
    spreadsheetId: SHEET_ID,
    range: 'Total_Purchase!B2', // update yahi karega
    valueInputOption: 'USER_ENTERED',
    requestBody: {
      values: [[newPurchase]],
    },
  });
}

// price get from here 
async function getPrice() {
  const client = await auth.getClient();
  const sheets = google.sheets({ version: "v4", auth: client });

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: SHEET_ID,
    range: "Total_stock!B3",
  });

  return response.data.values?.[0]?.[0] || 0;
}

// weight get from here sale of weight
async function getWeight() {
  const client = await auth.getClient();
  const sheets = google.sheets({ version: 'v4', auth: client });

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: SHEET_ID,
    range: 'Total_stock!B4', // yahan tera Total weight hoga
  });
  // console.log(response)
  // console.log(response.data.values?.[0]?.[0]);
  return response.data.values?.[0]?.[0] || 0;
}
// it will update from here 
async function updateWeight(newWeight) {
  const client = await auth.getClient();
  const sheets = google.sheets({ version: 'v4', auth: client });

  await sheets.spreadsheets.values.update({
    spreadsheetId: SHEET_ID,
    range: 'Total_stock!B4', // update yahi karega
    valueInputOption: 'USER_ENTERED',
    requestBody: {
      values: [[newWeight]],
    },
  });
}
// ya purchase ka weight ha 
async function getPurchaseWeight() {
  const client = await auth.getClient();
  const sheets = google.sheets({ version: 'v4', auth: client });

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: SHEET_ID,
    range: 'Total_Purchase!B3', // yahan tera Total weight hoga
  });
  // console.log(response)
  // console.log(response.data.values?.[0]?.[0]);
  return response.data.values?.[0]?.[0] || 0;
}
// it will update from here 
async function updatePurchaseWeight(newWeight) {
  const client = await auth.getClient();
  const sheets = google.sheets({ version: 'v4', auth: client });

  await sheets.spreadsheets.values.update({
    spreadsheetId: SHEET_ID,
    range: 'Total_Purchase!B3', // update yahi karega
    valueInputOption: 'USER_ENTERED',
    requestBody: {
      values: [[newWeight]],
    },
  });
}

//  ya wale cash sale 
async function getTodayCashSales() {
  const client = await auth.getClient();
  const sheets = google.sheets({ version: 'v4', auth: client });

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: SHEET_ID,
    range: 'Total_stock!B6', // yahan tera Total Sale hoga
  });

  // console.log("🔍 Cash Sales Cell (B6) response:", response.data);
  // console.log("💰 Cash Sales value:", response.data.values?.[0]?.[0]);

  return response.data.values?.[0]?.[0] || 0;
}

async function updateCashSales(newCash) {
  const client = await auth.getClient();
  const sheets = google.sheets({ version: 'v4', auth: client });

  // console.log("💵 Updating cash sales to:", newCash);

  await sheets.spreadsheets.values.update({
    spreadsheetId: SHEET_ID,
    range: 'Total_stock!B6', // update yahi karega
    valueInputOption: 'USER_ENTERED',
    requestBody: {
      values: [[newCash]],
    },
  });

  // console.log("✅ Cash sales updated successfully");
}

// ya purchase ka cash sale laga 
async function getTodayCashPurchase() {
  const client = await auth.getClient();
  const sheets = google.sheets({ version: 'v4', auth: client });

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: SHEET_ID,
    range: 'Total_Purchase!B5', // yahan tera Total cash purchase hoga
  });

  // console.log("🔍 Cash Sales Cell (B6) response:", response.data);
  // console.log("💰 Cash Sales value:", response.data.values?.[0]?.[0]);

  return response.data.values?.[0]?.[0] || 0;
}

async function updateCashPurchase(newCash) {
  const client = await auth.getClient();
  const sheets = google.sheets({ version: 'v4', auth: client });

  // console.log("💵 Updating cash purchase to:", newCash);

  await sheets.spreadsheets.values.update({
    spreadsheetId: SHEET_ID,
    range: 'Total_Purchase!B5', // update yahi karega
    valueInputOption: 'USER_ENTERED',
    requestBody: {
      values: [[newCash]],
    },
  });

  // console.log("✅ Cash sales updated successfully");
}

// ya wale credit sale 
async function getTodayCreditSales() {
  const client = await auth.getClient();
  const sheets = google.sheets({ version: 'v4', auth: client });

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: SHEET_ID,
    range: 'Total_stock!B5', // yahan tera Total Sale hoga
  });

  // console.log("🔍 Credit Sales Cell (B5) response:", response.data);
  // console.log("💰 Credit Sales value:", response.data.values?.[0]?.[0]);

  return response.data.values?.[0]?.[0] || 0;
}

async function updateCreditSales(newCreditSales) {
  const client = await auth.getClient();
  const sheets = google.sheets({ version: 'v4', auth: client });

  // console.log("💳 Updating credit sales to:", newCreditSales);

  await sheets.spreadsheets.values.update({
    spreadsheetId: SHEET_ID,
    range: 'Total_stock!B5', // update credit sales here
    valueInputOption: 'USER_ENTERED',
    requestBody: {
      values: [[newCreditSales]],
    },
  });

  // console.log("✅ Credit sales updated successfully");
}

// ya purchase ka credit column ha 
async function getTodayCreditPurchase() {
  const client = await auth.getClient();
  const sheets = google.sheets({ version: 'v4', auth: client });

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: SHEET_ID,
    range: 'Total_Purchase!B4', // yahan tera Total Sale hoga
  });

  return response.data.values?.[0]?.[0] || 0;
}

async function updateCreditPurchase(newCredit) {
  const client = await auth.getClient();
  const sheets = google.sheets({ version: 'v4', auth: client });

  // console.log("💳 Updating credit purchase to:", newCredit);

  await sheets.spreadsheets.values.update({
    spreadsheetId: SHEET_ID,
    range: 'Total_Purchase!B4', // update credit Purchase here
    valueInputOption: 'USER_ENTERED',
    requestBody: {
      values: [[newCredit]],
    },
  });

  // console.log("✅ Credit sales updated successfully");
}


module.exports = {
  saveBillToSheet, getStock, updateStock, getSales, updateSales, getPrice, getWeight, updateWeight, getTodayCashSales, getTodayCreditSales, updateCashSales, updateCreditSales, getLastReceiptNumber, updateLastReceiptNumber, generateNextReceiptId, getLastPurchaseNumber, savePurchaseToSheet, getPurchase, updatePurchase,getPurchaseWeight,updatePurchaseWeight,getTodayCashPurchase,updateCashPurchase,getTodayCreditPurchase,updateCreditPurchase
};


// this is only for testing purpose 

// if (require.main === module) {
//   (async () => {
//     try {
//       console.log("🔍 Testing gsheet.js - fetching stock...");
//       const stock = await getStock();
//       const Sale = await getSales()
//       const price = await getPrice()
//       const weight = await getWeight()
//       const credit = await getTodayCreditSales()
//       const cash = await getTodayCashSales()
//       const lastId = await getLastReceiptNumber()
//       console.log('lastId:', lastId);
//       console.log("✅ Stock fetched:", stock);
//       console.log("✅ Sale fetched:", Sale);
//       console.log("✅ Sale fetched:", price);
//       console.log("✅ weight fetched:", weight);
//       console.log("✅ credit fetched:", credit);
//       console.log("✅ credit fetched:", cash);

//     } catch (err) {
//       console.error("❌ Test failed:", err.message);
//     }
//   })();
// }