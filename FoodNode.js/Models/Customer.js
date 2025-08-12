const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema(
    {
        customername :{
            type: String,
            default: ""
        },
        customerimage: { type: String, default: null },
        customeremail :{
            type: String,
            default: ""
        },
        customerpassword :{
            type: String,
            default: ""
        },
        status :{
            type: String,
            default: 1
        },
        customerphone :{
            type: Number,
            default: 0
        }, 

        
    },
    { timestamps: true }
  );

    module.exports = mongoose.model('Customer', customerSchema);