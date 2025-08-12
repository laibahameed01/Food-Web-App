// const mongoose = require("mongoose");
// const schema = mongoose.Schema(
//   [
//   {
//     testname: String,
//     testid: String,
//     status: String,
//     title: String,
//     testdate: String,
    
//   },
// ],
//   { timestamps: true }
// );
// module.exports = mongoose.model("test", schema);


// testSchema.js
const mongoose = require('mongoose');

const testSchema = new mongoose.Schema({
  testname: String,
  testid: String,
  status: String,
  title: String,
  testdate: String
}, { timestamps: true });

module.exports = mongoose.model('Test', testSchema);
