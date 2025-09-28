
// const { setGlobalOptions } = require("firebase-functions");
// const { onRequest } = require("firebase-functions/https");
// const logger = require("firebase-functions/logger");
// setGlobalOptions({ maxInstances: 10 });

const functions = require("firebase-functions");
const express = require("express");
const cors = require("cors");
const stripe = require("stripe")(
  "sk_test_51SBljwFmfGhxG7gNbr64jXl50lDRUB8DSioQEMVkKliL83XPkUp5XfjzazIzMG1jUMzoRIfQ5JNAXuk4JhYdSqep00s51kcDp4"
);

// - API 

// - APP CONFIG
const app = express()

// - MIDDLEWARES
app.use(cors({origin: true}))
app.use(express.json())

// - API ROUTES
app.get("/", (req,res)=> res.status(200).send("Hello World!"));

app.post("/payments/create", async (req, res) => {
  const total = req.query.total;
  console.log(" Payment Request Received", total);

  const paymentIntent = await stripe.paymentIntents.create({
    amount: total,
    currency: "zar",
  });
  //if okay created

  res.status(201).send({
    clientSecret: paymentIntent.client_secret,
  });
});

// - LISTEN COMMANDS
exports.api = functions.https.onRequest(app)
