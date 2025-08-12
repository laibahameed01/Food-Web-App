const mongoose = require('mongoose');

const CheckoutSchema = new mongoose.Schema(
    {
        items:[],
        Subtotal :{
            type: Number,
            default: 0
        }, 
        Total:{
            type:Number,
            default:0
        },
        Shipping:{
            type:Number,
            default:45
        }
        
    },
    { timestamps: true }
  );

    module.exports = mongoose.model('Checkout', CheckoutSchema);