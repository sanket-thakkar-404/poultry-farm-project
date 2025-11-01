const axios = require("axios");

function setup() {
  console.log("🔌 Fake Arduino setup done...");
}

function loop() {
  const fakeWeight = (Math.random() * 15).toFixed(2);
  console.log("📡 Sending fake weight:", fakeWeight);

  axios.post("http://localhost:3000/api/weight", {
    weight: fakeWeight,
  })
    .then((res) => {
      // console.log("✅ Data sent successfully\n");
    })
    .catch((err) => {
      if (err.response) {
        console.error("❌ Server responded with status:", err.response.status);
        console.error("❌ Response data:", err.response.data);
      } else if (err.request) {
        console.error("❌ No response received from server");
      } else {
        console.error("❌ Error setting up request:", err.message);
      }
    });
}

setup();
setInterval(loop, 10000);