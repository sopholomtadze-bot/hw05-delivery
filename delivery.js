// delivery.js - შეკვეთის სრული საფასური და საბოლოო პასუხის ბეჭდვა
// Rules: მიტანა უფასოა წევრებისთვის (isMember) ან 50 ლარიდან ზემოთ შეკვეთაზე. სხვა შემთხვევაში: 3 ლარი + 0.5 ლარი ყოველ კმ-ზე.

// data 1
{
  const orderTotal = 85;
  const distanceKm = 4;
  const isMember = false;

  // calculation
  const baseFee = 3;
  const perKmFee = 0.5;
  const calculatedFee = baseFee + distanceKm * perKmFee;
  let deliveryFee;

  // decision
  if (isMember || orderTotal >= 50) {
    deliveryFee = 0;
  } else {
    deliveryFee = calculatedFee;
  }

  // result
  const finalTotal = orderTotal + deliveryFee;
  console.log(
    `შეკვეთა: ${orderTotal}₾, მანძილი: ${distanceKm} კმ, მიტანა: ${deliveryFee}₾. სულ გადასახდელია: ${finalTotal}₾.`
  );
}

// data 2
{
  const orderTotal = 35;
  const distanceKm = 2;
  const isMember = true;

  // calculation
  const baseFee = 3;
  const perKmFee = 0.5;
  const calculatedFee = baseFee + distanceKm * perKmFee;
  let deliveryFee;

  // decision
  if (isMember || orderTotal >= 50) {
    deliveryFee = 0;
  } else {
    deliveryFee = calculatedFee;
  }

  // result
  const finalTotal = orderTotal + deliveryFee;
  console.log(
    `შეკვეთა: ${orderTotal}₾, მანძილი: ${distanceKm} კმ, მიტანა: ${deliveryFee}₾. სულ გადასახდელია: ${finalTotal}₾.`
  );
}

// data 3
{
  const orderTotal = 160;
  const distanceKm = 9;
  const isMember = false;

  // calculation
  const baseFee = 3;
  const perKmFee = 0.5;
  const calculatedFee = baseFee + distanceKm * perKmFee;
  let deliveryFee;

  // decision
  if (isMember || orderTotal >= 50) {
    deliveryFee = 0;
  } else {
    deliveryFee = calculatedFee;
  }

  // result
  const finalTotal = orderTotal + deliveryFee;
  console.log(
    `შეკვეთა: ${orderTotal}₾, მანძილი: ${distanceKm} კმ, მიტანა: ${deliveryFee}₾. სულ გადასახდელია: ${finalTotal}₾.`
  );
}
