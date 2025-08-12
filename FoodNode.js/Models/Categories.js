const mongoose = require('mongoose');

const categoriesSchema = new mongoose.Schema(
    {
        catename :{
            type: String,
            default: ""
        },
        cateimages:{ type: String, default: null},
        status :{
            type: String,
            default: 1
        },
        menuId: { type: mongoose.Schema.Types.ObjectId, ref: "menuitems" }

    },
    { timestamps: true }
  );

module.exports = mongoose.model('Categories', categoriesSchema);