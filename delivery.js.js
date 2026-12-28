// delivery.js - Delivery fee calculator
// Rules: Free delivery if member (isMember) OR orderTotal >= 50.
// Otherwise: 3 + 0.5 per km (distanceKm).

// data
const orderTotal = 45;
const distanceKm = 6;
const isMember = false;

// calculation
const baseFee = 3;
const perKmFee = 0.5;
const qualifiesForFreeDelivery = isMember || orderTotal >= 50;
const calculatedFee = baseFee + distanceKm * perKmFee;

// decision
let deliveryFee;
let deliveryStatus;

if (qualifiesForFreeDelivery) {
  deliveryFee = 0;
  deliveryStatus = "უფასო მიტანა";
} else {
  deliveryFee = calculatedFee;
  deliveryStatus = "ფასიანი მიტანა";
}

// result
const summary = `შეკვეთა; ${orderTotal} | მანძილი; ${distanceKm} კმ | სტატუსი; ${deliveryStatus} | მიტანის საფასური; ${deliveryFee}`;

console.log(summary);