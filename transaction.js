function checkBalance() {
  return new Promise((resolve, reject) => {
    const balance = 100; 
    const amountToTransfer = 50;

    if (balance >= amountToTransfer) {
      console.log("✅ Balance sufficient");
      resolve(amountToTransfer);
    } else {
      reject("❌ Insufficient funds");
    }
  });
}

function deductAmount(amount) {
  return new Promise((resolve, reject) => {
    const success = true; 
    if (success) {
      console.log(`✅ Deducted $${amount}`);
      resolve();
    } else {
      reject("❌ Failed to deduct amount");
    }
  });
}

function confirmTransaction() {
  return new Promise((resolve, reject) => {
    const confirmed = true; 
    if (confirmed) {
      console.log("✅ Transaction confirmed");
      resolve("Transaction complete");
    } else {
      reject("❌ Transaction could not be confirmed");
    }
  });
}


checkBalance()
  .then(deductAmount)
  .then(confirmTransaction)
  .then((message) => {
    console.log("🎉", message);
  })
  .catch((error) => {
    console.error("🚨 Error:", error);
  });
