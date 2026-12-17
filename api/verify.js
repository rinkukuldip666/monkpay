import crypto from "crypto";
import Razorpay from "razorpay";
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});
export default async function handler(req, res) {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
  const body = razorpay_order_id + "|" + razorpay_payment_id;
  const expected = crypto.createHmac("sha256", process.env.RAZORPAY_KEY_SECRET).update(body).digest("hex");
  if (expected !== razorpay_signature) {
    return res.status(400).json({ success: false });
  }
  const payment = await razorpay.payments.fetch(razorpay_payment_id);
  if (payment.status === "captured" && payment.order_id === razorpay_order_id) {
    res.json({ success: true });
  } else {
    res.json({ success: false, msg: "Payment captured nahi hua - " + payment.status });
  }
      }
