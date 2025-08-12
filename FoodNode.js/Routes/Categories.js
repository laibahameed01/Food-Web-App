const  router  = require("express"). Router()

const Categories= require('../Models/Categories')

//create

router.post('/createcategoriesdata', async(req, res) => {
    console.log(req.body);
let b=req.body;

    try {

        const data = await Categories.create(b);
        res.json({ status: 1, data })
        console.log('category1')
    } catch (error) {
        console.log(error.message);
        res.json({
            message: error.message,
        })
    }

}) ;



//get data


router.get("/GetcategoriesData", async (req,res) => {
    console.log(req.body);
    try {
    let data= await Categories.find({ status: { $ne: -1 } })     //{ status: '1' }
    res.json({status:1, data:data})
    } catch (error) {
    res.json({
        status:0,
        message:error.message
    })
    }
});  

//Update

router.put("/UpdatecategoriesData", async (req,res) =>{
    console.log(req.body)
    let b = req.body; 
    try{
        let data = await Categories.findOneAndUpdate({ _id: b._id,}, b, {
            new: true,
        })
        res.json({ status: 1, data })
        } catch (err) {
        res.json({ status: -1, message: err.message })
        }
    });

//Delete

    // router.put("/DeletecategriesData", async (req,res) =>{
    //     console.log(req.body)
    //     let b = req.body; 
    //     try{
    //         let data = await Categories.findOneAndUpdate({ _id: b._id }, b, {
    //             new: true,
    //         })
    //         res.json({ status: 1, data })
    //         } catch (err) {
    //         res.json({ status: -1, message: err.message })
    //         }
    //     });

module.exports = router;
