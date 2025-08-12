const router = require("express").Router();
// const Categories = require ('../Models/Categories');
const menuitems = require('../Models/menuItems');



// Create menu item.
router.post('/createMenuItems', async (req, res) => {
    console.log(req.body)
    try {
        const menuItem = await menuitems.create(req.body);
        // res.json({ status: 1, data })
        res.json({ message: 'Menu item created successfully', menuItem ,status:1});
    } catch (error) {
        res.json({
            status:0,
            message:error.message
        })
    }
});

//Get+

router.get("/getmenuitemsData", async (req, res) => {
    console.log(req.body);
    try {
        let data = await menuitems.find({ status: { $ne: -1 } })
        // .populate("categoryId");
        console.log(data);
      return res.json({ status: 1, data: data });
    } catch (error) {
      return res.json({ status: 0, message: error.message });
    }
  });



//getItem by Param id
router.get("/getMenuItem/:id", async (req, res) => {
    const id = req.params.id; 
    console.log(id, 'this is id');
    try {
        const menuItem = await menuitems.findOne({ _id: id }); 
        if (!menuItem) { 
            return res.json({ status: 1, message: 'Menu item not found' });
        }
        res.json({ status: 1, data: menuItem });
    } catch (error) {
        res.json({
            status: 0,
            message: error.message
        });
    }
});

router.get("/getcatergory/:id", async (req, res) => {
    const id = req.params.id; 
    console.log(id, 'this is id');
    try {
        const menuItem = await menuitems.find({ categoryId: id }); 
        if (!menuItem) { 
            return res.json({ status: 1, message: 'Menu item not found' });
        }
        res.json({ status: 1, data: menuItem });
    } catch (error) {
        res.json({
            status: 0,
            message: error.message
        });
    }
});


router.put("/UpdateitemsData", async (req,res) =>{
    console.log(req.body)
    let b = req.body; 
    try{
        let data = await menuitems.findOneAndUpdate({ _id: b._id,}, b, {
            new: true,
        })
        res.json({ status: 1, data })
        } catch (err) {
        res.json({ status: -1, message: err.message })
        }
    });



module.exports = router;
