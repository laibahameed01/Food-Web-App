const  router  = require("express"). Router()
const Customer= require('../Models/Customer')


//create

router.post('/createcustomers', async(req, res) => {
    console.log(req.body);
let b=req.body;

    try {

        const data = await Customer.create(b);
        res.json({ status: 1, data })
        console.log('customer1')
    } catch (error) {
        res.json({
            message: error.message

        })
    }

}) ;



//get data


router.get("/GetcustomerData", async (req,res) => {
    console.log(req.body);
    try {
    let data= await Customer.find({ status: '1' })
    res.json({status:1, data:data})
    } catch (error) {
    res.json({
        status:0,
        message:error.message
    })
    }
});  

//Update

router.put("/UpdatecustomerData", async (req,res) =>{
    console.log(req.body)
    let b = req.body; 
    try{
        let data = await Customer.findOneAndUpdate({ _id: b._id,}, b, {
            new: true,
        })
        res.json({ status: 1, data })
        } catch (err) {
        res.json({ status: -1, message: err.message })
        }
    });

//Delete

    // router.put("/DeletecustomerData", async (req,res) =>{
    //     console.log(req.body)
    //     let b = req.body; 
    //     try{
    //         let data = await Customer.findOneAndUpdate({ _id: b._id }, b, {
    //             new: true,
    //         })
    //         res.json({ status: 1, data })
    //         } catch (err) {
    //         res.json({ status: -1, message: err.message })
    //         }
    //     });

module.exports = router;
