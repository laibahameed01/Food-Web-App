const  router  = require("express"). Router()
const Checkout = require("../Models/Checkout");



//create Checkout table

router.post('/Createcheckouttable', async(req,res)=>{
    console.log("req.body",req.body);
    let b=req.body;
    try {

        const data = await Checkout.create(b);
        res.json({ status: 1, data })
        console.log('checkout created')
    } catch (error) {
        res.json({
            message: error.message

        })
    }
});


router.get('/getCart', async (req, res) => {
    try {
        const data = await Checkout.find().sort({ createdAt: -1 }); 
        res.json({ status: 1, data });
    } catch (error) {
        res.json({ status: 0, message: error.message });
    }
});


module.exports = router;