let myExpress = require("express");
let app = myExpress();
var cors = require('cors')
app.use(myExpress.json());



let mongoose = require("mongoose");
mongoose.connect("mongodb+srv://laibahameed010:7410.852.963.@cluster0.x61llwb.mongodb.net/").then((e) => { console.log(e + "successfully created") }).catch((err) => {
   console.log(err);
});   


const dataRouter = require("./Routes/data");
app.use(cors())
app.use("/", dataRouter);
app.use('/uploads',myExpress.static('uploads'));
console.log(" hello");
// PopulateData();



app.listen(process.env.port || 3333, () => {
   console.log("server is running");
});



