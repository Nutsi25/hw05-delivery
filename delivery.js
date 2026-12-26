// პროგრამა ითვლის მიტანის საფასურს და გადასახდელ თანხას.
//წევრისთვის: 50 ლარიდან მიტანა უფასოა, 10 კმ-ზე შორს 8 ლარი, ახლოს 5 ლარი.
// data
const isMember = false;
const orderTotal = 50;
const distanceKm = 16;
// calculation //50 ლარიდან შეკვეთაზე მიტანა უფასოა.
const isFree = isMember || orderTotal >= 50;
// decision // სხვა შემთხვევაში: 10 კმ-ზე შორს 8 ლარი, 5 ლარი.
let fee;
if (isFree) {
  fee = 0;
} else if (distanceKm > 10) {
  fee = 8;
} else {
  fee = 5;
}
const total = orderTotal + fee;
// result
console.log(`შეკვეთა: ${orderTotal} ₾ | მიტანა: ${fee} ₾ | მანძილი: ${distanceKm} | სულ: ${total} ₾`);
