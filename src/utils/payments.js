// Mock payment module - easily replaceable with Stripe or a mobile money gateway

export const processMockPayment = (paymentDetails, amount) => {
  return new Promise((resolve, reject) => {
    // Simulate API network call delay
    setTimeout(() => {
      const { cardNumber, cardName, expiry, cvc } = paymentDetails;
      
      // Basic input validation
      if (!cardNumber || !cardName || !expiry || !cvc) {
        return reject(new Error("Please fill out all payment fields."));
      }

      // Remove spaces from card number to validate
      const cleanCard = cardNumber.replace(/\s+/g, '');
      if (cleanCard.length < 15 || cleanCard.length > 16) {
        return reject(new Error("Invalid card number format. Must be 15 or 16 digits."));
      }

      // Check for test card validation (standard Stripe test pattern)
      if (cleanCard.startsWith("4242") || cleanCard.startsWith("4000")) {
        resolve({
          success: true,
          transactionId: "TXN-" + Math.floor(10000000 + Math.random() * 90000000),
          amount: amount,
          message: "Payment processed successfully via Mock Stripe gateway."
        });
      } else {
        // Fallback: accept all other card numbers for mock testing, except ones ending in 9999 for testing failure states
        if (cleanCard.endsWith("9999")) {
          reject(new Error("Your card was declined. Please try another card or use WhatsApp/Mobile Money checkout."));
        } else {
          resolve({
            success: true,
            transactionId: "TXN-" + Math.floor(10000000 + Math.random() * 90000000),
            amount: amount,
            message: "Mock payment accepted."
          });
        }
      }
    }, 1500); // 1.5s delay to show loading spinners
  });
};
