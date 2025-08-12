const mongoose = require('mongoose');

const menuitemsSchema = new mongoose.Schema(
    {
        menuname :{
            type: String,
            default: ""
        },
        menuimages: String,
        description: String,
        status :{
            type: String,
            default: 1
        },
        price: Number,
        categoryId:String


    },
    { timestamps: true }
  );

    module.exports = mongoose.model('menuitems', menuitemsSchema);