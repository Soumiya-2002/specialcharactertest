const mongoose = require('mongoose');


const productOptionSchema = new mongoose.Schema({
   
    value: {
      type: Number,
      required: true
    },
    name: {
        type: String,
        required:true
      },
  
  });


const ProductOptionSchema = mongoose.model('productOption', productOptionSchema);
module.exports= ProductOptionSchema;