const express = require("express");

const Order = require('./order.model')
const {createAOrder, getOrderByEmail} = require("./order.controller")

const router = express.Router();


//create a endpoint
router.post("/", createAOrder);

//get order by user email
router.get("/email/:email", getOrderByEmail)






module.exports = router;