import Razorpay from "razorpay";
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});
export default async function handler(req, res) {
  const order = await razorpay.orders.create({
    amount: 99 * 100,
    currency: "INR",
    receipt: "test_" + Date.now(),
  });
  res.json({ order_id: order.id, key: process.env.RAZORPAY_KEY_ID });
}
