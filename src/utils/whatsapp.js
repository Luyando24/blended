// Utility to generate WhatsApp checkout URL and message

export const WHATSAPP_NUMBER = "260570260374"; // Without '+' sign for wa.me link

export const generateWhatsAppUrl = (order, cartItems, subtotal, deliveryFee, total) => {
  const methodText = order.deliveryMethod === "delivery" ? "Delivery" : "Pickup";
  
  let message = `*NEW ORDER - THE BLEND'D*\n\n`;
  message += `*Order Reference:* ${order.id}\n`;
  message += `*Customer:* ${order.customerName}\n`;
  message += `*Phone:* ${order.customerPhone}\n`;
  message += `*Email:* ${order.customerEmail}\n`;
  message += `*Method:* ${methodText}\n`;
  
  if (order.deliveryMethod === "delivery") {
    message += `*Address:* ${order.deliveryAddress}\n`;
  }
  
  message += `\n*ITEMS:*\n`;
  
  cartItems.forEach((item, index) => {
    let itemPrice = item.product.price;
    const addOns = [];
    
    if (item.customizations.protein) {
      addOns.push("Extra Protein (+K15.00)");
      itemPrice += 15.00;
    }
    if (item.customizations.honey) {
      addOns.push("Extra Honey (+K5.00)");
      itemPrice += 5.00;
    }
    if (item.customizations.chia) {
      addOns.push("Chia Seeds (+K7.00)");
      itemPrice += 7.00;
    }
    if (item.customizations.milkType === "oat") {
      addOns.push("Oat Milk swap (+K10.00)");
      itemPrice += 10.00;
    } else if (item.customizations.milkType === "almond") {
      addOns.push("Almond Milk swap (+K10.00)");
      itemPrice += 10.00;
    } else {
      addOns.push("Whole Milk");
    }

    message += `${index + 1}. *${item.product.name}* x ${item.quantity}\n`;
    message += `   Customization: ${addOns.join(", ")}\n`;
    message += `   Price: ZMW ${(itemPrice * item.quantity).toFixed(2)}\n\n`;
  });
  
  message += `*Subtotal:* ZMW ${subtotal.toFixed(2)}\n`;
  message += `*Delivery Fee:* ZMW ${deliveryFee.toFixed(2)}\n`;
  message += `*TOTAL AMOUNT:* ZMW ${total.toFixed(2)}\n\n`;
  message += `*Payment Preference:* ${order.paymentMethod === "momo" ? "Mobile Money (MTN/Airtel)" : "Stripe Test Card"}\n\n`;
  message += `Please confirm my order and send payment instructions. Thank you!`;

  const encodedText = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`;
};
