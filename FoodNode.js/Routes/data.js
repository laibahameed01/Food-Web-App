const router = require("express").Router();
const upload = require("./upload");
const Customer = require('./Customer')
const Categories = require ('./Categories')
const Checkout = require('./Checkout')
// const orders = require ('./Order')
// const Order = require ('./Order')
const menuitems = require ('./menuItems')
 

router.use("/upload", upload);
router.use("/Customer", Customer);
router.use("/Categories", Categories);
router.use("/Checkout", Checkout);
router.use("/Menuitems", menuitems);




module.exports = router;