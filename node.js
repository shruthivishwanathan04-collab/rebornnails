// server.js
const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const port = 3000;

app.use(bodyParser.json());

// Dummy DB
let orders = [];

// Your UPI ID
const UPI_ID = "your-upi@upi"; // replace with actual

// Twilio for SMS (install twilio)
const accountSid = "TWILIO_SID";
const authToken = "TWILIO_AUTH_TOKEN";
const client = require('twilio')(accountSid, authToken);

app.post('/create-payment', (req, res) => {
  const { product, customer, method } = req.body;
  const amount = product.offer * product.quantity;

  const deepLink = `upi://pay?pa=${UPI_ID}&pn=RebornNails&tn=${product.name}&am=${amount}&cu=INR`;
  
  // Save pending order
  orders.push({ product, customer, paid:false });

  res.json({ success:true, deepLink });
});

app.post('/verify-payment', (req,res)=>{
  const { product } = req.body;
  // For demo, we just simulate payment received
  const order = orders.find(o=>o.product.name===product.name && !o.paid);
  if(order){
    order.paid = true;

    // Send SMS
    client.messages.create({
      body: `Your order for ${product.name} is confirmed!`,
      from: 'YOUR_TWILIO_NUMBER',
      to: '+91' + order.customer.phone
    }).then(message=>console.log("SMS sent", message.sid));

    res.json({ paid:true });
  } else {
    res.json({ paid:false });
  }
});

app.listen(port, ()=>console.log(`Server running on port ${port}`));
