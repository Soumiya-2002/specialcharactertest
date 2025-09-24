const mongoose = require('mongoose');


const brandSchema = new mongoose.Schema({
   
    name: {
      type: String,
      required: true
    },
  
  });


const BrandSchema = mongoose.model('brandSchema', brandSchema);
module.exports= BrandSchema;